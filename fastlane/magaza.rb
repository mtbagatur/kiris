require 'fileutils'
require 'spaceship'

# App Store page. deliver picks the build and the content-rights answer only while submitting,
# so those two and the review contact are written here. CI logs are public: never print contact values.
module Magaza
  APP_ID = 'com.tahabagatur.kiris'.freeze
  EU = %w[AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE].freeze
  # Games need a local licence there: https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/
  LICENCE = %w[CHN VNM].freeze
  LOCALES = { 'tr' => 'tr', 'en' => 'en-US' }.freeze
  CONTACT = { contact_first_name: 'Taha', contact_last_name: 'Bağatur', contact_email: 'kiris@tahabagatur.com' }.freeze

  module_function

  def api
    Spaceship::ConnectAPI
  end

  def app
    api::App.find(APP_ID) || raise("App Store Connect'te #{APP_ID} bulunamadı")
  end

  def territories
    all = api.get_territories(limit: 200).all_pages.flat_map(&:to_models).map(&:id)
    missing = (EU + LICENCE + ['TUR']) - all
    raise "Ülke listesi eksik geldi: #{missing.join(', ')}" unless missing.empty?

    (all - EU - LICENCE).sort
  end

  # The repo keeps screenshots/{tr,en}; deliver wants its own locale names.
  def stage_screenshots(source, target)
    FileUtils.rm_rf(target)
    LOCALES.each do |from, to|
      files = Dir[File.join(source, from, '*.png')].sort
      raise "Ekran görüntüsü yok: #{from}" if files.empty?

      FileUtils.mkdir_p(File.join(target, to))
      FileUtils.cp(files, File.join(target, to))
    end
    target
  end

  # Apple may drop leading zeros ("20261217.005303" -> "20261217.5303"), so compare by number.
  def same_build?(one, other)
    one.to_s.split('.').map(&:to_i) == other.to_s.split('.').map(&:to_i)
  end

  def find_build(app, version, number)
    api::Build.all(app_id: app.id, version: version, platform: 'IOS').find { |b| same_build?(b.version, number) }
  end

  def ready_build(app, version, number)
    build = find_build(app, version, number)
    raise "Derleme #{number} (#{version}) bulunamadı" unless build
    raise "Derleme #{number} hazır değil: #{build.processing_state}" unless build.processing_state == 'VALID'

    build
  end

  def edit_version(app)
    app.get_edit_app_store_version(platform: 'IOS') || raise('Düzenlenebilir sürüm yok')
  end

  def review_detail(version)
    version.fetch_app_store_review_detail
  rescue StandardError
    nil # a new version has no review detail yet
  end

  def finish(app, build, notes:, phone: nil)
    version = edit_version(app)
    version.select_build(build_id: build.id)
    app.update(attributes: { content_rights_declaration: 'DOES_NOT_USE_THIRD_PARTY_CONTENT' })

    detail = CONTACT.merge(notes: notes.strip, demo_account_required: false)
    detail[:contact_phone] = phone.strip unless phone.to_s.strip.empty?
    current = review_detail(version)
    current ? current.update(attributes: detail) : version.create_app_store_review_detail(attributes: detail)
  end

  def phone?(app)
    !review_detail(edit_version(app))&.contact_phone.to_s.strip.empty?
  end

  # Read-only. One broken row must not hide the others.
  def report(app, version_string, number)
    version = app.get_edit_app_store_version(platform: 'IOS')
    info = app.fetch_edit_app_info
    row = lambda do |name, &read|
      [name, begin
        read.call.to_s
      rescue StandardError => e
        "okunamadı (#{e.class})"
      end]
    end
    [
      row.call('Sürüm') { version ? "#{version.version_string} #{version.app_version_state}" : 'yok' },
      row.call('Yayın biçimi') { version&.release_type || 'seçilmedi' },
      row.call("Derleme #{number}") { find_build(app, version_string, number)&.processing_state || 'bulunamadı' },
      row.call('Seçili derleme') { version&.build&.version || 'yok' },
      row.call('Sürüm dilleri') { version ? version.get_app_store_version_localizations.map(&:locale).sort.join(', ') : 'yok' },
      row.call('Uygulama dilleri') { info ? info.get_app_info_localizations.map(&:locale).sort.join(', ') : 'yok' },
      row.call('Yaş derecesi') { info&.app_store_age_rating || 'yok' },
      row.call('İçerik hakları') { app.content_rights_declaration || 'yok' },
      # Apple returns an empty schedule for an app that never had a price.
      row.call('Fiyat') { app.fetch_app_price_schedule&.get_manual_prices.to_a.any? ? 'ayarlı' : 'yok' },
      row.call('Ülkeler') { territory_summary(app) },
      row.call('İnceleme telefonu') { version && phone?(app) ? 'var' : 'yok' }
    ]
  end

  def territory_summary(app)
    availability = api.get_app_availability_v2(app_id: app.id)
    return 'ayarlanmadı' unless availability

    open = api.get_app_territory_availabilities(app_availability_id: availability.id).all_pages
              .flat_map(&:to_models).select(&:available).map { |t| t.territory.id }
    "#{open.size} açık; AB: #{(open & EU).size}, ruhsat isteyen: #{(open & LICENCE).size}, yeni ülkeler: #{availability.available_in_new_territories}"
  end
end
