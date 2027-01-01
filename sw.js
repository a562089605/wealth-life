const CACHE="wealth-life-V29.0.0-chef-beef-repeat-recovery1";
const HOSPITAL_ASSETS=["./assets/career/hospital/nurse/classmate-tuition.png","./assets/career/hospital/nurse/classmate-plan.png","./assets/career/hospital/nurse/classmate-snack.png","./assets/career/hospital/nurse/classmate-presentation.png","./assets/career/hospital/nurse/classmate-notes.png","./assets/career/hospital/nurse/classmate-introduction.png","./assets/career/hospital/nurse/classmate-library.png","./assets/career/hospital/nurse/coworker-job.png","./assets/career/hospital/nurse/backyard-bbq.png","./assets/career/hospital/nurse/case-discussion.png","./assets/career/hospital/nurse/charity-fair.png","./assets/career/hospital/nurse/director-care.png","./assets/career/hospital/nurse/director-support.png","./assets/career/hospital/nurse/manager-care.png","./assets/career/hospital/nurse/paid-training.png","./assets/career/hospital/nurse/patient-letter-universal.png","./assets/career/hospital/nurse/coworker-order.png","./assets/career/hospital/nurse/coworker-snack.png","./assets/career/hospital/nurse/coworker-chat.png","./assets/career/hospital/nurse/landlord-introduction.png","./hospital-careers.js?v=pt-career1", "./assets/career/hospital/doctor/portrait.webp", "./assets/career/town-stepping-stones/hospital-doctor.webp", "./assets/career/hospital/doctor/family.webp", "./assets/career/hospital/doctor/shared.webp", "./assets/career/hospital/doctor/studio.webp", "./assets/career/hospital/doctor/rent1.webp", "./assets/career/hospital/nurse/portrait.webp", "./assets/career/town-stepping-stones/hospital-nurse.webp", "./assets/career/hospital/nurse/family.webp", "./assets/career/hospital/nurse/shared.webp", "./assets/career/hospital/nurse/studio.webp", "./assets/career/hospital/nurse/rent1.webp", "./assets/career/hospital/rehab-therapist/portrait.webp", "./assets/career/town-stepping-stones/hospital-rehab-therapist.webp", "./assets/career/hospital/rehab-therapist/family.webp", "./assets/career/hospital/rehab-therapist/shared.webp", "./assets/career/hospital/rehab-therapist/studio.webp", "./assets/career/hospital/rehab-therapist/rent1.webp"];
const ASSETS=["./assets/hobbies/cooking/chef-chicken-repeat-receipt.webp","./assets/hobbies/cooking/chef-chicken-repeat-confirm.webp","./assets/hobbies/cooking/chef-chicken-done.webp","./assets/hobbies/cooking/chef-chicken-first-confirm.webp","./assets/hobbies/cooking/chef-chicken-receipt.webp","./assets/hobbies/cooking/chef-chicken-confirm.webp","./assets/hobbies/cooking/chef-fish-repeat-receipt.webp","./assets/hobbies/cooking/chef-fish-repeat-confirm.webp","./assets/hobbies/cooking/chef-fish-done.webp","./assets/hobbies/cooking/chef-fish-first-confirm.webp","./assets/hobbies/cooking/chef-fish-receipt.webp","./assets/hobbies/cooking/chef-fish-confirm.webp","./assets/hobbies/cooking/chef-beef-repeat-receipt.webp","./assets/hobbies/cooking/chef-beef-repeat-confirm.webp","./assets/hobbies/cooking/chef-beef-done.webp","./assets/hobbies/cooking/chef-beef-first-confirm.webp","./assets/hobbies/cooking/chef-beef-receipt.webp","./assets/career/restaurant/server-schedule.webp",'./monthly-statements.js?v=month-pay2',"./assets/hobbies/cooking/chef-beef-confirm.webp","./assets/hobbies/cooking/chef-loofah-repeat-receipt.webp","./assets/career/restaurant/server-hall.webp","./assets/career/restaurant/server-pay.webp","./assets/career/restaurant/server-rest.webp","./assets/career/restaurant/server-tips.webp","./assets/hobbies/cooking/chef-loofah-repeat-confirm.webp","./assets/hobbies/cooking/chef-loofah-done.webp","./assets/hobbies/cooking/chef-loofah-first-confirm.webp","./assets/hobbies/cooking/chef-loofah-receipt.webp","./assets/hobbies/cooking/chef-loofah-confirm.webp","./assets/hobbies/cooking/chef-egg-repeat-receipt.webp","./assets/hobbies/cooking/chef-egg-repeat-confirm.webp","./assets/hobbies/cooking/chef-egg-done.webp","./assets/hobbies/cooking/chef-egg-first-confirm.webp","./assets/hobbies/cooking/chef-egg-receipt.webp","./assets/hobbies/cooking/chef-egg-confirm.webp","./assets/hobbies/cooking/chef-kitchen.webp","./hobby-pages.css?v=chef-beef-repeat-recovery1","./emergency-payment.js?v=20261209-housing-funding1","./housing-bills.js?v=20261209-housing-funding1","./painted-pages.js?v=estate-release1","./painted-pages.css?v=housing-art-restore1","./education-pages.js?v=pt-career1","./flow.js?v=pt-home-relations1","./home-insurance.js?v=20261214-retirement-insurance1","./assets/education/study-progress-crayon.webp","./assets/studio/outlet-20261205.webp","./assets/studio/declutter-20261205.webp","./assets/studio/rainy-day-20261203.webp","./assets/shared/deposit-handover.webp","./assets/learning-redraw/progress.webp","./assets/learning-redraw/skills.webp","./assets/learning-redraw/latte.webp","./assets/learning-redraw/pour.webp","./assets/learning-redraw/management.webp","./assets/learning-redraw/hobbies.webp","./assets/learning-redraw/tasting.webp","./assets/learning-redraw/baking.webp","./assets/learning-redraw/photography.webp","./assets/learning-redraw/drawing.webp","./assets/learning-redraw/gardening.webp","./assets/learning-redraw/personalReading.webp","./assets/apartment/close-door-20261124-apartment-five1.webp","./assets/apartment/meal-prep-20261124-apartment-five1.webp","./assets/apartment/neighbor-soup-20261124-apartment-five1.webp","./assets/apartment/wrong-parcel-20261124-apartment-five1.webp","./assets/apartment/streetlight-20261124-apartment-five1.webp","./assets/studio/desk-20261124-studio-five1.webp","./assets/studio/sheets-20261124-studio-five1.webp","./assets/studio/ventilate-20261124-studio-five1.webp","./assets/studio/books-20261124-studio-five1.webp","./assets/studio/night-off-20261124-studio-five1.webp","./assets/shared/umbrella-20261124-shared-five1.webp","./assets/shared/fridge-20261124-shared-five1.webp","./assets/shared/internet-20261124-shared-five1.webp","./assets/shared/interview-20261124-shared-five1.webp","./assets/shared/electric-20261124-shared-five1.webp","./assets/finance/insurance-illustrations.webp","./assets/career-events-20261116/reserve-reference-header.webp","./assets/career-events-20261116/reserve-option-a.webp","./assets/career-events-20261116/reserve-option-b.webp","./assets/career-events-20261116/bakery-reference-header.webp","./assets/career-events-20261116/bakery-option-a.webp","./assets/career-events-20261116/bakery-option-b.webp","./assets/career-events-20261116/bakery-option-c.webp","./assets/career-events-20261116/partner-bakery-result.webp","./assets/career-events-20261116/bakery-result-pastry.webp","./assets/career-events-20261116/order-a-clock.webp","./assets/career-events-20261116/order-a-badge.webp","./assets/career-events-20261116/order-paper-strip.webp","./assets/career-events-20261116/order-yellow-wash.webp","./assets/career-events-20261116/order-reference-header.webp","./assets/career-events-20261116/order-option-b.webp","./assets/career-events-20261116/order-option-c.webp","./assets/career-events-20261116/machine-option-a.webp","./assets/career-events-20261116/machine-option-b.webp","./assets/career-events-20261116/partner-reserve.webp?v=20261119-painted2","./assets/career-events-20261116/partner-machine.webp?v=20261119-handpainted3","./assets/career-events-20261116/partner-beans.webp?v=20261119-painted2","./assets/career-events-20261116/partner-order.webp?v=20261119-reference6","./assets/career-events-20261116/partner-bakery.webp?v=20261119-painted2","./owner-housing.js?v=2","./etf-market-data.js?v=1", "./etf-market.js?v=2", "./etf-pages.js?v=20261218-etf-all-save-receipts1", "./etf-pages.css?v=20261218-etf-save-receipt1", "./assets/etf/us500-sell-reviewed.webp", "./assets/etf/us500-buy-reviewed.webp", "./assets/etf/ustotal-buy-reviewed.webp", "./assets/etf/ustotal-buy-receipt-reviewed.webp", "./assets/etf/international-buy-receipt-reviewed.webp", "./assets/etf/international-position-reviewed.webp", "./assets/etf/ustotal-position-reviewed.webp", "./assets/etf/ustotal-detail-reviewed-v2.webp", "./assets/etf/international-detail-reviewed.webp", "./assets/etf/ustotal-sell-lots-reviewed.webp", "./assets/etf/international-sell-lots-reviewed.webp", "./assets/etf/international-sell-reviewed.webp", "./assets/etf/ustotal-sell-reviewed.webp", "./assets/etf/ustotal-sell-receipt-reviewed.webp", "./assets/etf/us500-buy-receipt-reviewed.webp", "./assets/etf/us500-position-reviewed.webp", "./assets/etf/us500-settings-reviewed.webp", "./assets/etf/ustotal-settings-reviewed.webp", "./assets/etf/us500-sell-receipt-reviewed.webp", "./assets/etf/detail.webp", "./assets/etf/market.webp", "./assets/etf/settings.webp","./assets/bank-loans/receipt.webp", "./assets/bank-loans/repay.webp", "./assets/bank-loans/shortfall.webp","./home-insurance.css?v=20261124-premium-compact1", "./home-insurance.js?v=20261214-retirement-insurance1", "./assets/home-insurance/branch.webp", "./assets/home-insurance/claim-basic.webp", "./assets/home-insurance/claim-full.webp", "./assets/home-insurance/confirm.webp", "./assets/home-insurance/electrical.webp", "./assets/home-insurance/hail.webp", "./assets/home-insurance/kitchen.webp", "./assets/home-insurance/menu.webp", "./assets/home-insurance/plans.webp", "./assets/home-insurance/policy.webp", "./assets/home-insurance/renter.webp", "./assets/home-insurance/wind.webp","./relationship-avatars.js?v=20261217-nurse-rel7", "./assets/relationships/avatars/manager-female-01.webp", "./assets/relationships/avatars/manager-female-02.webp", "./assets/relationships/avatars/manager-female-03.webp", "./assets/relationships/avatars/manager-female-04.webp", "./assets/relationships/avatars/manager-female-05.webp", "./assets/relationships/avatars/manager-female-06.webp", "./assets/relationships/avatars/manager-male-01.webp", "./assets/relationships/avatars/manager-male-02.webp", "./assets/relationships/avatars/manager-male-03.webp", "./assets/relationships/avatars/manager-male-04.webp", "./assets/relationships/avatars/manager-male-05.webp", "./assets/relationships/avatars/manager-male-06.webp", "./assets/relationships/avatars/coworker-female-01.webp", "./assets/relationships/avatars/coworker-female-02.webp", "./assets/relationships/avatars/coworker-female-03.webp", "./assets/relationships/avatars/coworker-female-04.webp", "./assets/relationships/avatars/coworker-female-05.webp", "./assets/relationships/avatars/coworker-female-06.webp", "./assets/relationships/avatars/coworker-male-01.webp", "./assets/relationships/avatars/coworker-male-02.webp", "./assets/relationships/avatars/coworker-male-03.webp", "./assets/relationships/avatars/coworker-male-04.webp", "./assets/relationships/avatars/coworker-male-05.webp", "./assets/relationships/avatars/coworker-male-06.webp", "./assets/relationships/avatars/classmate-female-01.webp", "./assets/relationships/avatars/classmate-female-02.webp", "./assets/relationships/avatars/classmate-female-03.webp", "./assets/relationships/avatars/classmate-female-04.webp", "./assets/relationships/avatars/classmate-female-05.webp", "./assets/relationships/avatars/classmate-female-06.webp", "./assets/relationships/avatars/classmate-male-01.webp", "./assets/relationships/avatars/classmate-male-02.webp", "./assets/relationships/avatars/classmate-male-03.webp", "./assets/relationships/avatars/classmate-male-04.webp", "./assets/relationships/avatars/classmate-male-05.webp", "./assets/relationships/avatars/classmate-male-06.webp", "./assets/relationships/avatars/petfriend-female-01.webp", "./assets/relationships/avatars/petfriend-female-02.webp", "./assets/relationships/avatars/petfriend-female-03.webp", "./assets/relationships/avatars/petfriend-female-04.webp", "./assets/relationships/avatars/petfriend-female-05.webp", "./assets/relationships/avatars/petfriend-female-06.webp", "./assets/relationships/avatars/petfriend-male-01.webp", "./assets/relationships/avatars/petfriend-male-02.webp", "./assets/relationships/avatars/petfriend-male-03.webp", "./assets/relationships/avatars/petfriend-male-04.webp", "./assets/relationships/avatars/petfriend-male-05.webp", "./assets/relationships/avatars/petfriend-male-06.webp", "./assets/relationships/avatars/landlord-female-01.webp", "./assets/relationships/avatars/landlord-female-02.webp", "./assets/relationships/avatars/landlord-female-03.webp", "./assets/relationships/avatars/landlord-female-04.webp", "./assets/relationships/avatars/landlord-female-05.webp", "./assets/relationships/avatars/landlord-female-06.webp", "./assets/relationships/avatars/landlord-male-01.webp", "./assets/relationships/avatars/landlord-male-02.webp", "./assets/relationships/avatars/landlord-male-03.webp", "./assets/relationships/avatars/landlord-male-04.webp", "./assets/relationships/avatars/landlord-male-05.webp", "./assets/relationships/avatars/landlord-male-06.webp"].concat(["./relationship-pages.css?v=pt-mha-map13","./relationship-rules.js?v=estate-release1","./relationship-ui.js?v=estate-release1","./relationship-life-cards.js?v=pt-mha-map13", "./relationship-card-data.js?v=estate-life1", "./relationship-life-ui.js?v=pt-mha-map13","./assets/relationships/contact-list-20261110.webp","./assets/relationships/contact-detail-20261110.webp","./assets/relationships/manager-experience-20261110.webp","./assets/fonts/MaShanZheng-Regular.ttf","./assets/pets/vet-reminder-dog-20261107.webp","./assets/pets/vet-reminder-cat-20261107.webp","./assets/pets/vet-reminder-tortoise-20261107.webp","./assets/pets/vet-reminder-chameleon-20261107.webp","./assets/pets/vet-reminder-gecko-20261107.webp","./assets/pets/vet-reminder-spider-20261107.webp","./assets/pets/vet-reminder-crocodile-20261107.webp","./pet-insurance.js?v=20261107-petpremium55","./assets/pets/insurance-dog-20261106.webp","./assets/pets/insurance-cat-20261106.webp","./assets/pets/insurance-tortoise-20261106.webp","./assets/pets/insurance-chameleon-20261106.webp","./assets/pets/insurance-gecko-20261106.webp","./assets/pets/insurance-spider-20261106.webp","./assets/pets/insurance-crocodile-20261106.webp","./assets/pets/annual-dog-20261106.webp","./assets/pets/annual-cat-20261106.webp","./assets/pets/annual-tortoise-20261106.webp","./assets/pets/annual-chameleon-20261106.webp","./assets/pets/annual-gecko-20261106.webp","./assets/pets/annual-spider-20261106.webp","./assets/pets/annual-crocodile-20261106.webp","./assets/pets/monthly-fee-20261106.webp","./pet-basic-fees.js?v=20261106-petaudit1","./assets/pets/detail-actions-20261106.webp","./assets/pets/insurance-entry-20261106.webp","./pet-event-cards.js?v=20261107-spider120", "./assets/pets/events/companion-dog-20261105.webp", "./assets/pets/events/dog-unwell-20261106.webp", "./assets/pets/events/dog-social-20261106.webp", "./assets/pets/events/dog-surprise-20261106.webp", "./assets/pets/events/dog-accident-20261106.webp", "./assets/pets/events/companion-cat-20261105.webp", "./assets/pets/events/cat-unwell-20261106.webp", "./assets/pets/events/cat-social-20261106.webp", "./assets/pets/events/cat-surprise-20261106.webp", "./assets/pets/events/cat-accident-20261106.webp", "./assets/pets/events/companion-crocodile-20261105.webp", "./assets/pets/events/crocodile-unwell-20261106.webp", "./assets/pets/events/crocodile-social-20261106.webp", "./assets/pets/events/crocodile-surprise-20261106.webp", "./assets/pets/events/crocodile-accident-20261106.webp", "./assets/pets/events/companion-gecko-20261105.webp", "./assets/pets/events/gecko-unwell-20261106.webp", "./assets/pets/events/gecko-social-20261106.webp", "./assets/pets/events/gecko-surprise-20261106.webp", "./assets/pets/events/gecko-accident-20261106.webp", "./assets/pets/events/companion-spider-20261105.webp", "./assets/pets/events/spider-unwell-20261106.webp", "./assets/pets/events/spider-social-20261106.webp", "./assets/pets/events/spider-surprise-20261106.webp", "./assets/pets/events/spider-accident-20261106.webp", "./assets/pets/events/companion-tortoise-20261105.webp", "./assets/pets/events/tortoise-unwell-20261106.webp", "./assets/pets/events/tortoise-social-20261106.webp", "./assets/pets/events/tortoise-surprise-20261106.webp", "./assets/pets/events/tortoise-accident-20261106.webp", "./assets/pets/events/companion-chameleon-20261105.webp", "./assets/pets/events/chameleon-unwell-20261106.webp", "./assets/pets/events/chameleon-social-20261106.webp", "./assets/pets/events/chameleon-surprise-20261106.webp", "./assets/pets/events/chameleon-accident-20261106.webp"].concat(["./pet-events.js?v=20261207-event-layout1", "./pet-events-ui.js?v=estate-boss1", "./pet-events.css?v=20261215-confirmed-map1", "./assets/pets/events/companion-spider-20261105.webp", "./assets/pets/events/companion-gecko-20261105.webp", "./assets/pets/events/companion-tortoise-20261105.webp", "./assets/pets/events/mishap-20261105.webp", "./assets/pets/events/companion-crocodile-20261105.webp", "./assets/pets/events/companion-cat-20261105.webp", "./assets/pets/events/unwell-20261105.webp", "./assets/pets/events/companion-chameleon-20261105.webp", "./assets/pets/events/social-20261105.webp", "./assets/pets/events/injury-20261105.webp", "./assets/pets/events/companion-dog-20261105.webp"].concat(["./assets/pets/adoption-card-20261105.webp","./assets/pets/adoption-paper-20261105.webp","./assets/home/pet-selection-no-prices-20261105.webp", "./pet-pages.js?v=pet-coupon-confirm-all1", "./pet-pages.css?v=corgi-coupon-confirm1", "./assets/pets/adoption-dog-20261104.webp", "./assets/pets/clean-cat-20261104.webp", "./assets/pets/clean-chameleon-20261104.webp", "./assets/pets/clean-crocodile-20261104.webp", "./assets/pets/clean-dog-20261104.webp", "./assets/pets/clean-gecko-20261104.webp", "./assets/pets/clean-spider-20261104.webp", "./assets/pets/clean-tortoise-20261104.webp", "./assets/pets/detail-20261104.webp", "./assets/pets/overview-20261104.webp", "./assets/pets/success-cat-20261104.webp", "./assets/pets/success-chameleon-20261104.webp", "./assets/pets/success-crocodile-20261104.webp", "./assets/pets/success-dog-20261104.webp", "./assets/pets/success-gecko-20261104.webp", "./assets/pets/success-spider-20261104.webp", "./assets/pets/success-tortoise-20261104.webp"].concat(["./pet-adoption-entry.js?v=20261107-petdeadline1","./pet-adoption-entry.css?v=20261105-petcard2","./assets/home/pet-selection-seven-20261104.webp","./assets/home/family-corgi-20261104.webp","./assets/home/shared-corgi-20261104.webp","./assets/home/studio-corgi-20261104.webp","./assets/home/apartment-corgi-20261104.webp","./apartment-events.js?v=20261214-housing-rate1", "./assets/apartment/back-20261104.webp", "./assets/apartment/bricks-20261104.webp", "./assets/apartment/clean-20261104.webp", "./assets/apartment/company-20261104.webp", "./assets/apartment/display-20261104.webp", "./assets/apartment/exercise-20261104.webp", "./assets/apartment/flowers-20261104.webp", "./assets/apartment/knock-20261104.webp", "./assets/apartment/lastbus-20261104.webp", "./assets/apartment/lighting-20261104.webp", "./assets/apartment/pajamas-20261104.webp", "./assets/apartment/party-20261104.webp", "./assets/apartment/sing-20261104.webp", "./assets/apartment/spill-20261104.webp"].concat(["./studio-events.js?v=20261214-housing-rate1", "./assets/studio/back-20261103.webp", "./assets/studio/call-20261103.webp", "./assets/studio/cinema-20261103.webp", "./assets/studio/cook-20261103.webp", "./assets/studio/corner-20261103.webp", "./assets/studio/fridge-20261103.webp", "./assets/studio/gaming-20261103.webp", "./assets/studio/keepsake-20261103.webp", "./assets/studio/keys-20261103.webp", "./assets/studio/morning-20261103.webp", "./assets/studio/noise-20261103.webp", "./assets/studio/rain-20261103.webp", "./assets/studio/tea-20261103.webp"].concat(["./assets/shared/back-20261102.webp","./assets/shared/toolbox-shop-20261102.webp","./assets/shared/toolbox-neighbor-20261102.webp","./assets/shared/chat-night-20261102.webp","./assets/shared/meal-love-20261102.webp","./assets/shared/ride-b4-20261102.webp","./housing-time-debt.js?v=20261209-apartment-approved2","./shared-events.js?v=20261214-housing-rate1", "./assets/shared/chat-20261102.webp", "./assets/shared/clean-20261102.webp", "./assets/shared/cook-20261102.webp", "./assets/shared/games-20261102.webp", "./assets/shared/guest-20261102.webp", "./assets/shared/leak-20261102.webp", "./assets/shared/meal-20261102.webp", "./assets/shared/movie-20261102.webp", "./assets/shared/noise-20261102.webp", "./assets/shared/quilt-20261102.webp", "./assets/shared/ride-20261102.webp", "./assets/shared/toolbox-20261102.webp"].concat(["./family-events.js?v=20261214-housing-rate1","./family-home.js?v=server-shifts1","./family-home.css?v=20261202-shared-batch1","./assets/family/back-20261102.webp","./assets/family/background-20261102.webp","./assets/family/blessing-20261102.webp","./assets/family/care-20261102.webp","./assets/family/dinner-20261102.webp","./assets/family/disagreement-20261102.webp","./assets/family/flowers-20261102.webp","./assets/family/fridge-20261102.webp","./assets/family/lamplight-20261102.webp","./assets/family/love-20261102.webp","./assets/family/memories-20261102.webp","./assets/family/movie-20261102.webp","./assets/family/portrait-20261102.webp","./assets/family/teacher-20261102.webp","./housing-bills.js?v=20261124-direct-rent1", "./assets/pages/studio-reservation-1400-20261101.webp", "./assets/pages/studio-occupied-1400-20261101.webp", "./assets/pages/shared-reservation-900-20261101.webp", "./assets/pages/shared-occupied-900-20261101.webp", "./assets/pages/one-bedroom-reservation-1600-inlaid-20261101.webp", "./assets/pages/one-bedroom-occupied-1600-inlaid-20261101.webp", "./assets/pages/family-occupied-500-20261101.webp", "./assets/pages/life-monthly-bill-20261101.webp","./career-selection.js?v=server-overview3", "./career-selection.css?v=server-overview3", "./painted-pages.js?v=estate-release1", "./painted-pages.css?v=housing-art-restore1", "./assets/career/barista-character-20261101.webp", "./assets/pages/rest-20261101.webp", "./assets/pages/life-20261101.webp", "./assets/pages/housing-20261101.webp", "./assets/pages/family-20261101.webp","./room.js?v=estate-release1","./room.css?v=server-homes1","./assets/home/room-phone-20261101.webp","./release-info.js?v=20261124-release-metadata1","./financial-crisis.js?v=20261122-finance-saves1","./four-state.js?v=28.3-internal1","./rest-state.js?v=20261215-doctor-leave1","./coffee-salary.js?v=20261119-equity1","./housing-lease.js?v=school-renewal1","./pet-health.js?v=20261107-petdeadline1","./pet-care.js?v=20261113-review1","./necessary-bills.js?v=20261124-premium-required1","./recovery-ui.js?v=20261122-hide-rule-tips1","./medical-insurance.js?v=20261215-medical-cards1","./recovery-rules.js?v=28.3-internal1","./time-ledger.js?v=20261215-time-accounting1","./time-flow.js?v=pt-mha-map13","./assets/career/town.webp","./coffee-career.js?v=20261128-coffee-pay1", "./assets/career/barista-staff.webp", "./assets/career/barista-busy.webp", "./assets/career/barista-cut.webp", "./assets/career/barista-tip.webp", "./assets/career/barista-departure.webp", "./assets/career/shift-training.webp", "./assets/career/shift-schedule.webp", "./assets/career/shift-schedule-success.webp", "./assets/career/shift-schedule-failure.webp", "./assets/career/shift-complaint.webp", "./assets/career/shift-complaint-success.webp", "./assets/career/shift-complaint-failure.webp", "./assets/career/shift-acting.webp", "./assets/career/shift-acting-success.webp", "./assets/career/shift-acting-failure.webp", "./assets/career/shift-praise.webp", "./assets/career/barista-overview-partner.webp"] .concat(["./shift-lead.js?v=20261214-month-leave1","./shift-lead.css?v=28.3-internal1","./paper.css?v=20261124-confirmed-redraws1",'./coffee.js?v=estate-skills1','./town.js?v=fast-career-pawn1','./','./index.html','./core.js?v=pt-mha-map13','./flow.js?v=pt-home-relations1','./journey.js?v=dream-cashflow-preview2','./batch.js?v=pt-mha-map13','./revision.js?v=map-income-v1','./annual.js?v=nail-review2','./core.js?v=pt-mha-map13','./presentation.js?v=real-estate-start1','./presentation.css?v=20261209-room-menu1','./city.svg','./manifest.webmanifest','./icons/cottage-180.png','./icons/cottage-192.png','./icons/cottage-512.png']))))))));
ASSETS.push("./assets/finance/settlement-retry.webp");
ASSETS.push(...['corgi','cat','tortoise','gecko','chameleon','spider','crocodile'].map(pet=>'./assets/pets/'+pet+'-coupon-confirm-approved.webp'));
ASSETS.push('./assets/small-opportunities/reviewed/editing-legacy-failure-approved.webp');
ASSETS.push('./gameplay-intro.css?v=skip-intro1','./gameplay-intro.js?v=skip-intro1','./assets/gameplay-intro/goal.webp','./assets/gameplay-intro/month.webp','./assets/gameplay-intro/stock.webp','./assets/gameplay-intro/fund.webp','./assets/gameplay-intro/etf.webp','./assets/gameplay-intro/bond.webp','./assets/gameplay-intro/gold.webp');
ASSETS.push(...['chat','walk','walk-pair','meal','meal-pair','visit-pair'].map(name=>'./assets/career/real-estate/'+name+'.webp'));
ASSETS.push(...['contacts','rain-call','secret','advice'].map(key=>'./assets/career/real-estate/'+key+'.webp'));
ASSETS.push('./agent-office.js?v=estate-senior1','./assets/career/real-estate/office.webp','./assets/career/real-estate/schedule.webp','./assets/career/real-estate/pay.webp','./assets/career/real-estate/license.webp','./assets/career/real-estate/path.webp','./assets/career/real-estate/header.webp','./assets/career/real-estate/life.webp');
ASSETS.push(
 './assets/relationships/school-confirmed/school-classmate-comedy.webp',
 './assets/relationships/school-confirmed/school-classmate-morning.webp',
 './assets/relationships/school-confirmed/school-coworker-window.webp',
 './assets/relationships/school-confirmed/school-director-late.webp',
 './assets/relationships/school-confirmed/school-director-lesson.webp',
 './assets/relationships/school-confirmed/school-director-method.webp',
 './assets/relationships/school-confirmed/school-director-minutes.webp',
 './assets/relationships/school-confirmed/school-director-talk.webp',
 './assets/relationships/school-confirmed/school-lead-district-resources.webp',
 './assets/relationships/school-confirmed/school-lead-feedback.webp',
 './assets/relationships/school-confirmed/school-lead-grade-support.webp'
);
ASSETS.push('./assets/career/restaurant/chef-receipt-art.webp','./assets/career/restaurant/chef-bill-frame.webp');
ASSETS.push('./assets/career/restaurant/chef-competition.webp?v=chef-promotion-crayon1','./assets/career/restaurant/chef-promotion-requirements.webp');
ASSETS.push("./education-pages.css?v=teacher-tuition-heading1","./education-pages.js?v=pt-career1");
ASSETS.push("./education-pages.css?v=teacher-study-notebook1","./education-pages.js?v=pt-career1",
 ...["pace","pace-doctorate","pause","resume"].map(mode=>"./assets/school-career/study-notebook-"+mode+".webp"));
ASSETS.push(...["associate","master","doctorate"].map(id=>"./assets/school-career/graduation-"+id+"-reviewed.webp"));
ASSETS.push("./education-pages.css?v=teacher-graduation-review1","./education-pages.js?v=pt-career1");
ASSETS.push("./assets/school-career/map-c/next-month-borrow.webp");
ASSETS.push(...["./relationship-life-ui.js?v=pt-mha-map13", "./school-map-cards.js?v=principal-soft-g2", "./school-map-compact.css?v=school-borrow1", "./assets/relationships/school-reviewed/classmate-credit.webp", "./assets/relationships/school-reviewed/classmate-paper.webp", "./assets/relationships/school-reviewed/classmate-seat.webp", "./assets/relationships/school-reviewed/coworker-basketball.webp", "./assets/relationships/school-reviewed/coworker-carpool.webp", "./assets/relationships/school-reviewed/coworker-duty.webp", "./assets/relationships/school-reviewed/coworker-umbrella.webp", "./assets/relationships/school-reviewed/happiness.webp", "./assets/relationships/school-reviewed/intimacy.webp", "./assets/relationships/school-reviewed/reply.webp"]);
ASSETS.push(...['returned-dish','closing-stock','lead-shift','seasonal-dish','roster'].map(id=>'./assets/career/restaurant/sous-map-'+id+'.webp'));
ASSETS.push(...['banquet-menu','stove-out','beef-yield','cantonese-demo','signature-flavor'].map(id=>'./assets/career/restaurant/head-chef-map-'+id+'.webp?v=chef-portrait-refresh1'));
ASSETS.push('./town.js?v=fast-career-pawn1','./chef-prep-map.js?v=chef-portrait-refresh1','./chef-prep-map.css?v=1');
ASSETS.push(...['banquet','soy-sauce','staff-meal','stations','new-colleague'].map(id=>'./assets/career/restaurant/prep-map-'+id+'.webp'));
ASSETS.push(...['first-wok','tangerine-peel','portions','difference','menu-photo'].map(id=>'./assets/career/restaurant/cook-map-'+id+'.webp'));
ASSETS.push('./relationship-rules.js?v=estate-release1','./relationship-card-data.js?v=estate-life1','./relationship-life-cards.js?v=pt-mha-map13','./relationship-life-ui.js?v=pt-mha-map13');
ASSETS.push(...['library','notes','presentation','snack','plan'].map(id=>'./assets/relationships/cards/chef-classmate-'+id+'.webp'));
ASSETS.push(...['which-step','extra-table','taste','greens','anniversary'].map(id=>'./assets/relationships/cards/chef-manager-'+id+'.webp'));
ASSETS.push(...['chat','snack','bookshelf','order','job'].map(id=>'./assets/relationships/cards/chef-coworker-'+id+'.webp'));
ASSETS.push('./relationship-card-data.js?v=estate-life1','./relationship-life-cards.js?v=pt-mha-map13','./relationship-life-ui.js?v=pt-mha-map13','./assets/relationships/cards/landlord-private-chef.webp');
ASSETS.push('./education-pages.js?v=pt-career1','./education-painted.js?v=chef-course-clarity1','./education-painted.css?v=chef-course-clarity1','./assets/education-painted/routes-chef-allowance.webp');
ASSETS.push("./assets/small-opportunities/reviewed/book-clearance-failure-approved.webp","./assets/small-opportunities/reviewed/book-clearance-success-approved.webp");
ASSETS.push("./assets/small-opportunities/reviewed/book-clearance-ready-approved.webp","./assets/small-opportunities/reviewed/book-clearance-loan-approved.webp");
ASSETS.push('./education-pages.js?v=pt-career1','./education-painted.js?v=chef-course-clarity1','./assets/education-painted/enrollment-chef.webp');
ASSETS.push("./assets/small-opportunities/reviewed/solar-success-approved.webp","./assets/small-opportunities/reviewed/solar-failure-approved.webp");
ASSETS.push('./career-learning-pages.js?v=pt-mha-map13','./career-learning.css?v=server-shifts1','./assets/career/restaurant/chef-study-menu.webp');
ASSETS.push("./assets/small-opportunities/reviewed/station-lockers-success-approved.webp","./assets/small-opportunities/reviewed/station-lockers-failure-approved.webp");
ASSETS.push('./education-painted.js?v=chef-course-clarity1','./career-learning-pages.js?v=pt-mha-map13','./assets/education-painted/routes-chef.webp');
ASSETS.push("./assets/small-opportunities/reviewed/station-lockers-ready-approved.webp","./assets/small-opportunities/reviewed/station-lockers-loan-approved.webp");
ASSETS.push(...['prep','cooking','management'].map(id=>'./assets/career/restaurant/chef-practice-'+id+'.webp'));
ASSETS.push('./career-learning-pages.js?v=pt-mha-map13','./career-learning.css?v=server-shifts1');
ASSETS.push("./assets/small-opportunities/reviewed/laundry-success-approved.webp","./assets/small-opportunities/reviewed/laundry-failure-approved.webp");
ASSETS.push("./assets/small-opportunities/reviewed/laundry-ready-approved.webp","./assets/small-opportunities/reviewed/laundry-loan-approved.webp");
ASSETS.push(...['market','wedding','snacks','wonton','contest'].map(id=>'./assets/hobbies/cooking/map/cooking-'+id+'.webp'));
ASSETS.push("./assets/small-opportunities/reviewed/market-tents-receipt-approved.webp");
ASSETS.push("./assets/small-opportunities/reviewed/market-tents-loan-approved.webp");
ASSETS.push("./assets/small-opportunities/reviewed/market-tents-offer-reviewed.webp");
ASSETS.push("./assets/small-opportunities/reviewed/auction-win-approved.webp","./assets/small-opportunities/reviewed/auction-lose-approved.webp");
ASSETS.push("./assets/small-opportunities/reviewed/auction-ready-approved.webp","./assets/small-opportunities/reviewed/auction-short-approved.webp");
ASSETS.push(...["ready","short","decision","delegate","restock"].map(page=>"./assets/small-opportunities/reviewed/vending-"+page+"-approved.webp"));
ASSETS.push(...["decision","sell","repair-pass","repair-fail","rent"].map(page=>"./assets/small-opportunities/reviewed/truck-"+page+"-approved.webp"));
ASSETS.push("./assets/small-opportunities/reviewed/charging-ready.webp","./assets/small-opportunities/reviewed/charging-short.webp","./assets/small-opportunities/reviewed/charging-invested.webp");
ASSETS.push("./assets/small-opportunities/reviewed/chamber-maturity.webp");
ASSETS.push('./assets/career/hospital/doctor/coworker-chat.png','./assets/career/hospital/doctor/coworker-snack.png','./assets/career/hospital/doctor/coworker-bookshelf.png','./assets/career/hospital/doctor/moving-meal.png','./assets/career/hospital/doctor/coworker-birthday.png','./assets/career/hospital/doctor/coworker-job.png');
ASSETS.push("./assets/career/hospital/doctor/manager-leave.png","./assets/career/hospital/doctor/manager-lecture.png","./assets/career/hospital/doctor/manager-care.png","./assets/career/hospital/doctor/manager-experience.png","./assets/career/hospital/doctor/manager-bonus.png");
ASSETS.push("./assets/career/hospital/doctor/landlord-renewal.png");
ASSETS.push("./assets/small-opportunities/reviewed/swap-market-pause-painted.webp");
ASSETS.push("./assets/small-opportunities/reviewed/swap-market-settlement-painted.webp");
ASSETS.push(...["./career-learning-integration.js?v=school-audit1", "./career-learning-pages.js?v=pt-mha-map13", "./career-learning.css?v=server-shifts1", "./core.js?v=pt-mha-map13", "./hobby-pages.js?v=chef-beef-repeat-recovery1", "./relationship-card-data.js?v=estate-life1", "./relationship-life-cards.js?v=pt-mha-map13", "./relationship-life-ui.js?v=pt-mha-map13", "./relationship-pages.css?v=pt-mha-map13", "./relationship-ui.js?v=estate-release1", "./school-map-card-data.js?v=school-audit1", "./school-map-cards.js?v=principal-soft-g2", "./school-map-compact.css?v=review2", "./assets/school-career/map-c/exam-option.png", "./shared-interest-card-data.js?v=nail-review2", "./skill-card-art.css?v=nail-review2"]);
ASSETS.push("./assets/small-opportunities/reviewed/swap-market-receipt.webp");
ASSETS.push("./assets/small-opportunities/reviewed/swap-market-main.webp");
ASSETS.push("./assets/small-opportunities/reviewed/parcel-pickup-receipt.webp");
ASSETS.push("./assets/small-opportunities/reviewed/dog-walk-delegated-cash.webp");
ASSETS.push("./assets/small-opportunities/reviewed/breakfast-pickup-receipt.webp");
ASSETS.push('./assets/relationships/cards/school-landlord-renewal.webp');
ASSETS.push("./assets/small-opportunities/reviewed/ice-cream-freezer-receipt.webp");
ASSETS.push("./assets/small-opportunities/reviewed/apartment-coffee-cash-offer.webp");
ASSETS.push('./assets/school-career/senior-promotion-approved.webp','./assets/school-career/senior-promotion-scene.webp',...Array.from({length:20},(_,i)=>'./assets/relationships/avatars/map-contact-'+String(i).padStart(2,'0')+'.webp'));
ASSETS.push("./assets/small-opportunities/reviewed/apartment-coffee-receipt.webp");
ASSETS.push("./assets/small-opportunities/reviewed/dryer-partnership-offer.webp","./assets/small-opportunities/reviewed/dryer-partnership-receipt.webp","./assets/small-opportunities/reviewed/dryer-partnership-button-gold.webp","./assets/small-opportunities/reviewed/dryer-partnership-button-green.webp");
ASSETS.push('./assets/relationships/school-director/visit-group-result.webp');
ASSETS.push(...['chat','meal','walk','visit'].flatMap(kind=>['catch-up','shared-interests','disagreement','encouragement','weekend','photos','awkward'].map(scene=>'./assets/relationships/school-director/'+kind+'-'+scene+'-result.webp')));
ASSETS.push("./assets/small-opportunities/reviewed/weekend-coffee-button-gold.webp","./assets/small-opportunities/reviewed/weekend-coffee-button-green.webp","./assets/small-opportunities/reviewed/weekend-coffee-failure-experience.webp","./assets/small-opportunities/reviewed/weekend-coffee-failure-two-experience.webp","./assets/small-opportunities/reviewed/weekend-coffee-success-experience.webp","./assets/small-opportunities/reviewed/weekend-coffee-success-two-experience.webp");
ASSETS.push('./assets/relationships/school-director/chat-board-activity.webp');
ASSETS.push('./assets/map-life/soloWalk.webp', ...['today','noSlot','booking'].map(id=>'./assets/map-life-daily-20261208/'+id+'.webp'));
ASSETS.push('./assets/relationships/school-director/contact-board.webp','./assets/relationships/school-director/contact-morgan.webp');
ASSETS.push("./assets/small-opportunities/reviewed/postoffice-offer.webp","./assets/small-opportunities/reviewed/postoffice-offer-loan.webp","./assets/small-opportunities/reviewed/postoffice-invested.webp");
ASSETS.push(...['original','blank','slip','paper-link'].map(part=>'./assets/relationships/school-director/directory-c-'+part+'.webp'));
ASSETS.push(...['chat-activity','chat-result','meal-result','walk-result','visit-result','visit-dog-result','affinity-result-icon','happiness-result-icon'].map(name=>'./assets/relationships/school-director/'+name+'.webp'));
ASSETS.push("./assets/small-opportunities/reviewed/advertising-offer.webp","./assets/small-opportunities/reviewed/advertising-invested.webp");
ASSETS.push(...['meal','walk','visit'].map(kind=>'./assets/relationships/school-director/'+kind+'-activity.webp'));
ASSETS.push(...["good","poor"].map(result=>"./assets/small-opportunities/reviewed/orchard-settlement-"+result+".webp"));
ASSETS.push("./assets/small-opportunities/reviewed/orchard-invested.webp");
ASSETS.push("./assets/small-opportunities/reviewed/orchard-offer.webp");
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-renovated.webp");
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-application-signed.webp");
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-application-deferred.webp");
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-sale-receipt.webp");
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-buyer.webp");
ASSETS.push(...["station-shop-renovation","station-shop-renewed","station-shop-renewal-declined","station-shop-application"].map(card=>"./assets/small-opportunities/reviewed/"+card+".webp"));
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-renewal.webp");
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-buy-receipt.webp");
ASSETS.push("./assets/small-opportunities/reviewed/station-shop-buy.webp");
ASSETS.push("./assets/small-opportunities/reviewed/school-flat-lease-application.webp");
ASSETS.push("./assets/small-opportunities/reviewed/school-flat-buyer.webp", "./assets/small-opportunities/reviewed/school-flat-sale-receipt.webp");
ASSETS.push(...['barista','shiftLead','manager','partner','latte','pourOver','customer-service','management','sprig'].map(name=>'./assets/career-crayon/profile-reviewed/'+name+'.webp'));
ASSETS.push('./assets/relationships/cards/coworker-moving-meal-confirmed.webp');
ASSETS.push(...['flower-equity','bluestone-bookshop'].flatMap(card=>['loan','buy','skip'].map(action=>
 './assets/small-opportunities/reviewed/'+card+'-action-'+action+'.webp')));
ASSETS.push('./assets/pets/cleaning-b-approved/dog.png','./assets/pets/cleaning-b-approved/cat.png','./assets/pets/cleaning-b-approved/crocodile.png','./assets/pets/cleaning-b-approved/gecko.png','./assets/pets/cleaning-b-approved/spider.png','./assets/pets/cleaning-b-approved/tortoise.png','./assets/pets/cleaning-b-approved/chameleon.png');
ASSETS.push(...['cd-success-scene','cd-details-scene','cd-holdings-scene','cd-withdrawal-scene','cd-maturity-scene','cd-sprig','emergency-footer-approved'].map(name=>'./assets/finance/'+name+'.webp'));
ASSETS.push('./assets/pets/adoption-approved/crocodile.png');
ASSETS.push('./assets/finance/cd-success-scene.webp','./assets/finance/cd-details-scene.webp');
ASSETS.push('./assets/finance/cd-buy-interest.webp','./assets/finance/cd-buy-maturity.webp','./assets/finance/cd-buy-principal.webp','./assets/finance/cd-buy-rate.webp','./assets/finance/cd-buy-scene.webp');
ASSETS.push('./assets/etf/international-sell-receipt-reviewed.webp','./assets/etf/world-buy-receipt-reviewed.webp','./assets/etf/smallcap-buy-receipt-reviewed.webp','./assets/etf/emerging-buy-receipt-reviewed.webp','./assets/etf/emerging-position-reviewed.webp','./assets/etf/emerging-sell-lots-reviewed.webp','./assets/etf/emerging-sell-receipt-reviewed.webp','./assets/etf/smallcap-position-reviewed.webp','./assets/etf/world-position-reviewed.webp','./assets/etf/world-sell-lots-reviewed.webp','./assets/etf/smallcap-sell-lots-reviewed.webp','./assets/etf/smallcap-sell-receipt-reviewed.webp','./assets/etf/world-sell-receipt-reviewed.webp');
ASSETS.push('./assets/pages/housing-booking-approved/family.png','./assets/pages/housing-booking-approved/shared.png','./assets/pages/housing-booking-approved/studio.png','./assets/pages/housing-booking-approved/rent1.png');
ASSETS.push('./assets/bank-loans/early-detail-scene.webp','./assets/bank-loans/early-confirm-scene.webp');
ASSETS.push('./assets/pages/housing-entry-approved/shared.png','./assets/pages/housing-entry-approved/studio.png','./assets/pages/housing-entry-approved/rent1.png');
ASSETS.push('./assets/bank-loans/form-quote-paper.png');
ASSETS.push(...["./assets/pets/confirmed-map/cat-accident.webp", "./assets/pets/confirmed-map/cat-companion.webp", "./assets/pets/confirmed-map/cat-social.webp", "./assets/pets/confirmed-map/cat-surprise.webp", "./assets/pets/confirmed-map/chameleon-accident.webp", "./assets/pets/confirmed-map/chameleon-companion.webp", "./assets/pets/confirmed-map/chameleon-social.webp", "./assets/pets/confirmed-map/chameleon-surprise.webp", "./assets/pets/confirmed-map/crocodile-accident.webp", "./assets/pets/confirmed-map/crocodile-companion.webp", "./assets/pets/confirmed-map/crocodile-social.webp", "./assets/pets/confirmed-map/crocodile-surprise.webp", "./assets/pets/confirmed-map/dog-accident.webp", "./assets/pets/confirmed-map/dog-companion.webp", "./assets/pets/confirmed-map/dog-social.webp", "./assets/pets/confirmed-map/dog-surprise.webp", "./assets/pets/confirmed-map/gecko-accident.webp", "./assets/pets/confirmed-map/gecko-companion.webp", "./assets/pets/confirmed-map/gecko-social.webp", "./assets/pets/confirmed-map/gecko-surprise.webp", "./assets/pets/confirmed-map/spider-accident.webp", "./assets/pets/confirmed-map/spider-companion.webp", "./assets/pets/confirmed-map/spider-social.webp", "./assets/pets/confirmed-map/spider-surprise.webp", "./assets/pets/confirmed-map/tortoise-accident.webp", "./assets/pets/confirmed-map/tortoise-companion.webp", "./assets/pets/confirmed-map/tortoise-social.webp", "./assets/pets/confirmed-map/tortoise-surprise.webp"]);
ASSETS.push('./housing-move-cards.css?v=rental-handover-k1','./assets/pages/current-housing-20261213/family.webp');
ASSETS.push(...["./assets/pets/approved-medical/cat-unwell.webp", "./assets/pets/approved-medical/chameleon-unwell.webp", "./assets/pets/approved-medical/crocodile-unwell.webp", "./assets/pets/approved-medical/dog-unwell.webp", "./assets/pets/approved-medical/gecko-unwell.webp", "./assets/pets/approved-medical/spider-unwell.webp", "./assets/pets/approved-medical/tortoise-unwell.webp", "./assets/pets/silver-events/social-cutout.webp"]);
ASSETS.push('./assets/finance/asset-ledger-shared-20261214.webp','./assets/finance/cd-ledger-scene-20261214.webp');
ASSETS.push('./assets/pets/silver-events/accident-cutout.webp','./assets/pets/silver-events/accident-insured-cutout.webp');
ASSETS.push('./assets/pages/month-leave/confirm-face.webp','./assets/pages/month-leave/scheduled-face.webp');
ASSETS.push('./assets/pages/month-leave/scheduled.webp');
ASSETS.push('./painted-pages.js?v=estate-release1','./assets/pages/priority-rest/prompt.webp','./assets/pages/priority-rest/scheduled.webp');
ASSETS.push(...["./assets/education/progress-frame/arrangement.webp", "./assets/education/progress-frame/books.webp", "./assets/education/progress-frame/calendar.webp", "./assets/education/progress-frame/cap.webp", "./assets/education/progress-frame/check.webp", "./assets/education/progress-frame/chef-scene.webp", "./assets/education/progress-frame/clock.webp", "./assets/education/progress-frame/coins.webp", "./assets/education/progress-frame/house.webp", "./assets/education/progress-frame/ribbon-left.webp", "./assets/education/progress-frame/ribbon-right.webp", "./assets/education/progress-frame/scene.webp", "./assets/education/progress-frame/title.webp", "./assets/education/progress-frame/tuition.webp", "./assets/education/progress-frame/wallet.webp"]);
ASSETS.push('./assets/career/hospital/nurse/senior-01.gif','./assets/career/hospital/nurse/senior-02.gif','./assets/career/hospital/nurse/senior-03.gif','./assets/career/hospital/nurse/senior-04.gif','./assets/career/hospital/nurse/senior-05.gif');
ASSETS.push('./assets/career/hospital/nurse/charge-01.gif','./assets/career/hospital/nurse/charge-02.gif','./assets/career/hospital/nurse/charge-03.gif','./assets/career/hospital/nurse/charge-04.gif','./assets/career/hospital/nurse/charge-05.gif');
ASSETS.push('./assets/career/hospital/nurse/manager-01.gif','./assets/career/hospital/nurse/manager-02.gif','./assets/career/hospital/nurse/manager-03.gif','./assets/career/hospital/nurse/manager-04.gif','./assets/career/hospital/nurse/manager-05.gif');
ASSETS.push('./nurse-map.js?v=event-ledger1','./nurse-map.css?v=nurse-pay-skills1',
 './assets/career/hospital/nurse/rn-01.gif','./assets/career/hospital/nurse/rn-02.gif','./assets/career/hospital/nurse/rn-03.gif','./assets/career/hospital/nurse/rn-04.gif','./assets/career/hospital/nurse/rn-05.gif');
ASSETS.push('./doctor-map.js?v=doctor-map-crayon2','./doctor-map.css?v=doctor-map-crayon1','./assets/career/hospital/doctor/crayon/night-handoff.webp?v=2','./assets/career/hospital/doctor/crayon/morning-rounds.webp?v=2','./assets/career/hospital/doctor/crayon/family-update.webp?v=2','./assets/career/hospital/doctor/crayon/overtime.webp?v=2','./assets/career/hospital/doctor/crayon/thank-you-letter.webp?v=2','./assets/career/hospital/doctor/crayon/patient-dispute.webp?v=2');
ASSETS.push('./assets/career/hospital/doctor/crayon/mentoring.webp?v=2','./assets/career/hospital/doctor/crayon/consultation.webp?v=2','./assets/career/hospital/doctor/crayon/insurance-review.webp?v=2','./assets/career/hospital/doctor/crayon/extra-shift.webp?v=2','./assets/career/hospital/doctor/crayon/annual-award.webp?v=2','./assets/career/hospital/doctor/crayon/medical-lawsuit.webp?v=2');
ASSETS.push('./assets/career/hospital/doctor/crayon/invited-talk.webp?v=2','./assets/career/hospital/doctor/crayon/treatment-disagreement.webp?v=2','./assets/career/hospital/doctor/crayon/peer-review.webp?v=2','./assets/career/hospital/doctor/crayon/complex-referral.webp?v=2','./assets/career/hospital/doctor/crayon/student-gratitude.webp?v=2','./assets/career/hospital/doctor/crayon/patient-loss.webp?v=2','./assets/career/hospital/doctor/crayon/clinic-backlog.webp?v=2','./assets/career/hospital/doctor/crayon/safety-review.webp?v=2','./assets/career/hospital/doctor/crayon/physician-retention.webp?v=2','./assets/career/hospital/doctor/crayon/budget-cuts.webp?v=2','./assets/career/hospital/doctor/crayon/department-award.webp?v=2','./assets/career/hospital/doctor/crayon/ehr-downtime.webp?v=2');
ASSETS.push('./presentation.css?v=20261214-picker-paper1','./assets/finance/opportunity-picker/with-assets.webp','./assets/finance/opportunity-picker/without-assets.webp');
ASSETS.push(...['dog','cat','tortoise','chameleon','gecko','spider','crocodile','monthly-fee'].map(id=>'./assets/pets/profile-20261214/'+id+'.webp'));
ASSETS.push('./assets/career/hospital/doctor/study-menu.webp','./assets/career/hospital/doctor/degree.webp');
ASSETS.push('./assets/hobbies/events/fitness-news-trial-approved.webp');
ASSETS.push(...["./assets/hobbies/events/confirmed-scenes/baking-burnt.webp", "./assets/hobbies/events/confirmed-scenes/baking-cake.webp", "./assets/hobbies/events/confirmed-scenes/baking-decoration.webp", "./assets/hobbies/events/confirmed-scenes/baking-invite.webp", "./assets/hobbies/events/confirmed-scenes/baking-treat.webp", "./assets/hobbies/events/confirmed-scenes/drawing-card.webp", "./assets/hobbies/events/confirmed-scenes/drawing-colors.webp", "./assets/hobbies/events/confirmed-scenes/drawing-sketch.webp", "./assets/hobbies/events/confirmed-scenes/drawing-town.webp", "./assets/hobbies/events/confirmed-scenes/photography-composition.webp", "./assets/hobbies/events/confirmed-scenes/photography-dusk.webp", "./assets/hobbies/events/confirmed-scenes/photography-invite.webp", "./assets/hobbies/events/confirmed-scenes/photography-rain.webp", "./assets/hobbies/events/confirmed-scenes/photography-share.webp", "./assets/hobbies/events/confirmed-scenes/tasting-compare.webp", "./assets/hobbies/events/confirmed-scenes/tasting-news.webp", "./assets/hobbies/events/confirmed-scenes/tasting-notes.webp", "./assets/hobbies/events/confirmed-scenes/tasting-queue-no-queue.webp", "./assets/hobbies/events/confirmed-scenes/tasting-queue-no-suitable-cafe.webp", "./assets/hobbies/events/confirmed-scenes/tasting-queue-queue.webp", "./assets/hobbies/events/confirmed-scenes/tasting-queue.webp"]);
ASSETS.push(...['notes','news','visit','visit-train','visit-leave','visit-alternate','class'].map(id=>'./assets/hobbies/events/fitness-'+id+'-approved.webp'));
ASSETS.push('./assets/school-career/map/teacher-holiday-approved.webp');
ASSETS.push('./education-painted.css?v=chef-course-clarity1');
ASSETS.push('./assets/hobbies/events/fitness-invite/approved.png');
ASSETS.push(...['seeds','cutting','water','strawberries','pots'].map(id=>'./assets/hobbies/events/gardening-approved/garden-'+id+'.webp'));
ASSETS.push(...['parking','double-shops','storage','clinic-rental','solar','laundry','kitchen','charging','cold-chain','cooling','rehab','equipment-financing'].flatMap(id=>['quote','receipt','sale'].map(stage=>'./assets/fast-track/'+id+'-'+stage+'.webp')));
ASSETS.push('./map-life.js?v=20261217-life-books-approved1','./map-life.css?v=20261217-life-no-outer-art1','./assets/map-life/new-coworker-card.webp','./assets/map-life/new-supervisor-card.webp','./assets/map-life/reader-contact-card.webp','./assets/map-life/volunteer-contact-card.webp');
ASSETS.push('./assets/small-opportunities/reviewed/dryer-partnership-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/apartment-coffee-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/ice-cream-freezer-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/breakfast-pickup-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/dog-walk-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/parcel-pickup-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/pet-photos-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/freelance-paired.webp');
ASSETS.push('./assets/small-opportunities/reviewed/repair-paired.webp','./assets/small-opportunities/reviewed/market-research-paired.webp','./assets/small-opportunities/reviewed/design-paired.webp','./assets/small-opportunities/reviewed/sound-paired.webp','./assets/small-opportunities/reviewed/garden-paired.webp','./assets/small-opportunities/reviewed/tutor-paired.webp','./assets/small-opportunities/reviewed/craft-paired.webp','./assets/small-opportunities/reviewed/photo-paired.webp','./assets/small-opportunities/reviewed/editing-paired.webp','./assets/small-opportunities/reviewed/resale-paired.webp');
ASSETS.push('./hobby-pages.js?v=chef-beef-repeat-recovery1','./hobby-pages.css?v=chef-beef-repeat-recovery1');
ASSETS.push('./assets/confirmed-20261128/room-month-end.webp');
ASSETS.push(...['invite','notes','news','visit','class'].map(id=>'./assets/hobbies/events/fitness-'+id+'.webp'));
ASSETS.push('./hobby-learning.js?v=nail-review2', './hobby-pages.js?v=chef-beef-repeat-recovery1', './hobby-pages.css?v=chef-beef-repeat-recovery1', './career-learning-pages.js?v=pt-mha-map13', './assets/hobbies/cooking/overview.webp', './assets/hobbies/cooking/detail.webp', './assets/hobbies/cooking/egg.webp', './assets/hobbies/cooking/loofah.webp', './assets/hobbies/cooking/beef.webp', './assets/hobbies/cooking/fish.webp', './assets/hobbies/cooking/chicken.webp');
ASSETS.push('./assets/hobby-cards-confirmed/baking.webp','./assets/hobby-cards-confirmed/drawing.webp','./assets/hobby-cards-confirmed/fitness.webp','./assets/hobby-cards-confirmed/gardening.webp','./assets/hobby-cards-confirmed/hobby-barista.webp','./assets/hobby-cards-confirmed/hobby-doctor.webp','./assets/hobby-cards-confirmed/hobby-teacher.webp','./assets/hobby-cards-confirmed/personalReading.webp','./assets/hobby-cards-confirmed/photography.webp','./assets/hobby-cards-confirmed/tasting.webp');
ASSETS.push("./assets/small-opportunities/big-school-flat.webp","./assets/small-opportunities/big-station-shop.webp","./assets/small-opportunities/big-river-home.webp","./assets/small-opportunities/big-auction.webp","./assets/small-opportunities/big-truck.webp");
ASSETS.push('./assets/skill-cards-confirmed/administration.webp','./assets/skill-cards-confirmed/barista.webp','./assets/skill-cards-confirmed/clinicalJudgment.webp','./assets/skill-cards-confirmed/communication.webp','./assets/skill-cards-confirmed/coordination.webp','./assets/skill-cards-confirmed/doctor.webp','./assets/skill-cards-confirmed/instruction.webp','./assets/skill-cards-confirmed/latte.webp','./assets/skill-cards-confirmed/management.webp','./assets/skill-cards-confirmed/pourOver.webp','./assets/skill-cards-confirmed/service.webp','./assets/skill-cards-confirmed/teacher.webp','./assets/skill-cards-confirmed/teamwork.webp','./skill-card-art.css?v=nail-review2','./skill-card-art.js?v=hobby-menu11','./career-learning-pages.js?v=pt-mha-map13','./hobby-pages.js?v=chef-beef-repeat-recovery1');
ASSETS.push(...['home','bookshop','film','rest','school','travel','park','cruise','scholarship','retire'].map(goal=>'./assets/finance/dream-'+goal+'-banner.webp'));
ASSETS.push('./finance-pages.css?v=20261218-auto-invest-summary1','./journey.js?v=dream-cashflow-preview2');
ASSETS.push('./assets/pets/clean-care-corgi-banner.webp','./hobby-pages.js?v=chef-beef-repeat-recovery1',
 './hobby-pages.css?v=chef-beef-repeat-recovery1','./assets/hobby-review/fitness-detail.webp');
ASSETS.push('./assets/relationships/contact-options-crayon.webp','./assets/relationships/contact-everyday-meal-c.webp','./assets/relationships/contact-everyday-chat-c.webp','./assets/relationships/contact-everyday-walk-c.webp','./assets/relationships/contact-everyday-visit-c.webp','./assets/relationships/contact-everyday-teacherChat-c.webp');
ASSETS.push('./career-learning-pages.js?v=pt-mha-map13',
 './career-learning.css?v=server-shifts1','./career-selection.js?v=server-overview3',
 './assets/career/restaurant/server-overview.webp','./assets/career/restaurant/chef-overview-79.webp','./assets/career/restaurant/chef-skills-art.webp');
ASSETS.push(...['prep','cooking','management'].map(id=>'./assets/career/restaurant/chef-detail-'+id+'.webp'));
ASSETS.push(...["./assets/career/hospital/doctor/activities.webp", "./assets/career/hospital/doctor/chat.webp", "./assets/career/hospital/doctor/chat-cafe.webp", "./assets/career/hospital/doctor/meal-dinner.webp", "./assets/career/hospital/doctor/walk-river.webp", "./assets/career/hospital/doctor/contact.webp", "./assets/career/hospital/doctor/directory.webp", "./assets/career/hospital/doctor/family-rain.webp", "./assets/career/hospital/doctor/family-upper.webp", "./assets/career/hospital/doctor/family-window.svg", "./assets/career/hospital/doctor/rent1-home.webp", "./assets/career/hospital/doctor/shared-home.webp", "./assets/career/hospital/doctor/studio-home.webp", "./assets/career/hospital/doctor/studio-upper.webp"]);
ASSETS.push(...HOSPITAL_ASSETS,
 './assets/career/restaurant/chef-room-labels.webp',
 './assets/career/restaurant/chef-room-exit.webp',
 './assets/career/restaurant/chef-rest.webp',
 './assets/career/hospital/doctor/rest.webp');
for(const housing of ['family','shared','studio','rent1','own']){
 ASSETS.push('./assets/career/restaurant/chef-room-'+housing+'.webp?v='+(housing==='shared'?'shared1':housing==='studio'?'studio2':housing==='rent1'?'rentcat1':'bluecat1'));
}
for(const home of ['family','shared','studio','rent1']){
 ASSETS.push('./assets/career/restaurant/server-room-'+home+'.webp');
}
for(const role of ['chef','server','bartender']){
 ASSETS.push('./assets/career/restaurant/'+role+'-portrait.webp',
  './assets/career/town-stepping-stones/restaurant-'+role+'.webp');
}
ASSETS.push(...['doctor','nurse','rehab-therapist'].map(id=>'./assets/career/hospital/'+id+'/overview.webp'));
ASSETS.push('./assets/confirmed-20261128/finance-dream-tile.webp','./assets/confirmed-20261128/finance-home-option-paper.webp','./assets/confirmed-20261128/finance-home-unlettered.webp','./assets/confirmed-20261128/finance-insurance-tile.webp','./assets/fonts/finance-option-serif.woff');
ASSETS.push('./assets/career-crayon/profile-side-left.webp','./assets/career-crayon/profile-side-right.webp');
ASSETS.push('./assets/approved-skills/crayon-b/service.webp');
ASSETS.push(...['cost','time','energy','xp-latte','xp-pour','xp-management','leaf'].map(name=>'./assets/approved-skills/crayon-b/'+name+'.webp'));
ASSETS.push(...['401k','ira','planning','savings'].map(id=>'./assets/finance/retirement-20261209/'+id+'.webp'));
ASSETS.push('./assets/finance/retirement-home-20261209.webp');
ASSETS.push(...['dog','cat','tortoise','chameleon','gecko','spider','crocodile'].map(id=>'./assets/pets/insurance-review/'+id+'-card-20261209.webp'));
ASSETS.push(...['us500','ustotal','international','world','smallcap','emerging'].map(id=>'./assets/etf/purchase-history/'+id+'.webp'));
ASSETS.push('./assets/career-learning-20261115/cafe-storefront-equity.webp');
ASSETS.push(...["close-door","meal-prep","neighbor-soup","wrong-parcel","streetlight","family-tour","hot-water","street-view","swap-shelf","elevator-service"].map(id=>'./assets/apartment/approved-20261209/'+id+'.webp'));
ASSETS.push(...["pajamas","display","bricks","exercise","lastbus","lighting","company","clean","spill","sing","party","knock"].map(id=>'./assets/apartment/approved-20261209/'+id+'.webp'));
ASSETS.push('./assets/finance/fund-approved/sell-all-revised.webp','./assets/finance/fund-approved/reduce-receipt-revised.webp','./assets/finance/fund-approved/reduce-revised.webp','./assets/finance/fund-approved/add-receipt-revised.webp','./assets/finance/fund-approved/add-revised.webp','./assets/finance/fund-approved/position-revised.webp','./assets/finance/fund-approved/holdings-header.webp','./assets/finance/fund-approved/holdings-footer.webp');
ASSETS.push(...['header','position','footer'].map(part=>'./assets/finance/stock-buy-20261209/holdings-'+part+'.webp'));
ASSETS.push('./assets/finance/stock-buy-20261209/add-receipt-approved.webp','./assets/finance/stock-buy-20261209/add-approved.webp','./assets/finance/stock-buy-20261209/position-approved.webp','./assets/finance/stock-buy-20261209/receipt-approved.webp?v=20261213-receipt-chart1','./assets/finance/stock-buy-20261209/nova-approved.webp?v=20261213-clean-paper1','./assets/finance/stock-buy-20261209/nova-reference.png?v=20261213-market-buttons1');
ASSETS.push(...['nova','harbor','blue','orbit','care'].map(id=>'./assets/finance/stock-buy-20261209/'+id+'.png'));
ASSETS.push('./assets/finance/emergency-20261209/overview.png','./assets/finance/emergency-20261209/deposit.png','./assets/finance/emergency-20261209/withdrawal.webp');
ASSETS.push(...['family','shared','studio','rent1'].map(kind=>'./assets/pages/current-housing-20261213/'+kind+'.webp'));
ASSETS.push('./assets/pages/housing-change-approved-20261214.webp');
ASSETS.push('./assets/finance/emergency-approved-20261208.webp');
ASSETS.push(...["./assets/studio/approved-20261208/14-down-jacket-30.png", "./assets/studio/approved-20261208/15-full-of-cooking-smoke.png", "./assets/studio/approved-20261208/16-tulips.png", "./assets/studio/approved-20261208/17-night-off-milk-tea.png", "./assets/studio/approved-20261208/18-rainy-day.png", "./assets/studio/approved-20261208/19-declutter.png", "./assets/studio/approved-20261208/20-desk-outlet-final.png"]);
ASSETS.push(...['staff','busy','cut','tip','departure'].map(id=>'./assets/barista-map-20261208/'+id+'.webp'));
ASSETS.push(...["broken-cup", "chat", "clean", "cook", "deposit-handover", "entry-light", "games", "guest", "internet", "leak", "meal", "mock-interview", "movie", "next-building-parcel", "noise", "old-sofa", "quilt", "ride", "roommate-birthday", "toolbox", "toolbox-neighbor", "toolbox-shop", "window-fireworks"].map(id=>'./assets/shared/approved-20261208/'+id+'.webp'));
ASSETS.push('./education-pages.css?v=20261214-study-progress-art1','./education-pages.js?v=pt-career1','./education-monthly.js?v=pt-career1','./assets/education/enrollment-desk.webp');
ASSETS.push('./relationship-pages.css?v=pt-mha-map13','./relationship-ui.js?v=estate-release1');
ASSETS.push('./relationship-pages.css?v=pt-mha-map13','./relationship-life-ui.js?v=pt-mha-map13');
ASSETS.push('./relationship-pages.css?v=pt-mha-map13','./relationship-life-ui.js?v=pt-mha-map13');
ASSETS.push('./career-learning.css?v=server-shifts1','./career-learning-pages.js?v=pt-mha-map13','./assets/relationships/cards/landlord-introduction-confirmed-20261207.webp');
ASSETS.push('./assets/hobbies/events/crayon/baking-cake.webp','./assets/hobbies/events/crayon/baking-decoration.webp','./assets/hobbies/events/crayon/baking-invite.webp','./assets/hobbies/events/crayon/baking-treat.webp','./assets/hobbies/events/crayon/drawing-card.webp','./assets/hobbies/events/crayon/drawing-colors.webp','./assets/hobbies/events/crayon/drawing-invite.webp','./assets/hobbies/events/crayon/drawing-sketch.webp','./assets/hobbies/events/crayon/drawing-town.webp','./assets/hobbies/events/crayon/photography-composition.webp','./assets/hobbies/events/crayon/photography-dusk.webp','./assets/hobbies/events/crayon/photography-invite.webp','./assets/hobbies/events/crayon/photography-rain.webp','./assets/hobbies/events/crayon/photography-share.webp','./assets/hobbies/events/crayon/tasting-compare.webp','./assets/hobbies/events/crayon/tasting-invite.webp','./assets/hobbies/events/crayon/tasting-news.webp','./assets/hobbies/events/crayon/tasting-notes.webp','./assets/hobbies/events/crayon/tasting-queue-no-queue.webp','./assets/hobbies/events/crayon/tasting-queue-no-suitable-cafe.webp','./assets/hobbies/events/crayon/tasting-queue-queue.webp','./assets/hobbies/events/crayon/tasting-queue.webp');
ASSETS.push('./assets/hobbies/events/baking-earring-crayon.webp');
ASSETS.push('./assets/relationships/avatars-crayon/landlord-female-01.webp', './assets/relationships/avatars-crayon/landlord-female-02.webp', './assets/relationships/avatars-crayon/landlord-female-03.webp', './assets/relationships/avatars-crayon/landlord-female-04.webp', './assets/relationships/avatars-crayon/landlord-female-05.webp', './assets/relationships/avatars-crayon/landlord-female-06.webp', './assets/relationships/avatars-crayon/landlord-male-01.webp', './assets/relationships/avatars-crayon/landlord-male-02.webp', './assets/relationships/avatars-crayon/landlord-male-03.webp', './assets/relationships/avatars-crayon/landlord-male-04.webp', './assets/relationships/avatars-crayon/landlord-male-05.webp', './assets/relationships/avatars-crayon/landlord-male-06.webp', './assets/relationships/avatars-crayon/manager-female-01.webp', './assets/relationships/avatars-crayon/manager-female-02.webp', './assets/relationships/avatars-crayon/manager-female-03.webp', './assets/relationships/avatars-crayon/manager-female-04.webp', './assets/relationships/avatars-crayon/manager-female-05.webp', './assets/relationships/avatars-crayon/manager-female-06.webp', './assets/relationships/avatars-crayon/manager-male-01.webp', './assets/relationships/avatars-crayon/manager-male-02.webp', './assets/relationships/avatars-crayon/manager-male-03.webp', './assets/relationships/avatars-crayon/manager-male-04.webp', './assets/relationships/avatars-crayon/manager-male-05.webp', './assets/relationships/avatars-crayon/manager-male-06.webp', './assets/relationships/avatars-crayon/petfriend-female-01.webp', './assets/relationships/avatars-crayon/petfriend-female-02.webp', './assets/relationships/avatars-crayon/petfriend-female-03.webp', './assets/relationships/avatars-crayon/petfriend-female-04.webp', './assets/relationships/avatars-crayon/petfriend-female-05.webp', './assets/relationships/avatars-crayon/petfriend-female-06.webp', './assets/relationships/avatars-crayon/petfriend-male-01.webp', './assets/relationships/avatars-crayon/petfriend-male-02.webp', './assets/relationships/avatars-crayon/petfriend-male-03.webp', './assets/relationships/avatars-crayon/petfriend-male-04.webp', './assets/relationships/avatars-crayon/petfriend-male-05.webp', './assets/relationships/avatars-crayon/petfriend-male-06.webp', './assets/relationships/avatars-crayon/teacher-female-01.webp', './assets/relationships/avatars-crayon/teacher-female-02.webp', './assets/relationships/avatars-crayon/teacher-female-03.webp', './assets/relationships/avatars-crayon/teacher-female-04.webp', './assets/relationships/avatars-crayon/teacher-female-05.webp', './assets/relationships/avatars-crayon/teacher-male-01.webp', './assets/relationships/avatars-crayon/teacher-male-02.webp', './assets/relationships/avatars-crayon/teacher-male-03.webp', './assets/relationships/avatars-crayon/teacher-male-04.webp', './assets/relationships/avatars-crayon/teacher-male-05.webp');
ASSETS.push('./assets/approved-skills/cost.webp','./assets/approved-skills/energy.webp','./assets/approved-skills/frame.webp','./assets/approved-skills/latte.webp','./assets/approved-skills/leaf.webp','./assets/approved-skills/management.webp','./assets/approved-skills/pourOver.webp','./assets/approved-skills/service.webp','./assets/approved-skills/time.webp','./assets/approved-skills/xp.webp');
ASSETS.push("./assets/hobby-review/baking-icon.webp", "./assets/hobby-review/baking.webp", "./assets/hobby-review/drawing-icon.webp", "./assets/hobby-review/drawing.webp", "./assets/hobby-review/gardening-icon.webp", "./assets/hobby-review/gardening.webp", "./assets/hobby-review/overview.webp", "./assets/hobby-review/personalReading-icon.webp", "./assets/hobby-review/personalReading.webp", "./assets/hobby-review/photography-icon.webp", "./assets/hobby-review/photography.webp", "./assets/hobby-review/stat-cost.webp", "./assets/hobby-review/stat-energy.webp", "./assets/hobby-review/stat-happiness.webp", "./assets/hobby-review/stat-stress.webp", "./assets/hobby-review/stat-time.webp", "./assets/hobby-review/stat-xp.webp", "./assets/hobby-review/tasting-icon.webp", "./assets/hobby-review/tasting.webp");
ASSETS.push('./assets/pages/family-current-redraw.webp');
ASSETS.push('./assets/confirmed-redraws/bond.webp','./assets/confirmed-redraws/classmate-f-1.webp','./assets/confirmed-redraws/classmate-f-2.webp','./assets/confirmed-redraws/classmate-f-3.webp','./assets/confirmed-redraws/classmate-f-4.webp','./assets/confirmed-redraws/classmate-f-5.webp','./assets/confirmed-redraws/classmate-m-1.webp','./assets/confirmed-redraws/classmate-m-2.webp','./assets/confirmed-redraws/classmate-m-3.webp','./assets/confirmed-redraws/classmate-m-4.webp','./assets/confirmed-redraws/classmate-m-5.webp','./assets/confirmed-redraws/coworker-f-1.webp','./assets/confirmed-redraws/coworker-f-2.webp','./assets/confirmed-redraws/coworker-f-3.webp','./assets/confirmed-redraws/coworker-f-4.webp','./assets/confirmed-redraws/coworker-f-5.webp','./assets/confirmed-redraws/coworker-m-1.webp','./assets/confirmed-redraws/coworker-m-2.webp','./assets/confirmed-redraws/coworker-m-3.webp','./assets/confirmed-redraws/coworker-m-4.webp','./assets/confirmed-redraws/coworker-m-5.webp','./assets/confirmed-redraws/directory.webp','./assets/confirmed-redraws/handover.webp','./assets/confirmed-redraws/medical-basic.webp','./assets/confirmed-redraws/medical-full.webp','./assets/confirmed-redraws/medical.webp','./assets/confirmed-redraws/new-coworker.webp','./assets/confirmed-redraws/return-home.webp');
ASSETS.push('./assets/school-career/approved-cafeteria-card.webp','./assets/school-career/approved-cafeteria-scene.webp','./assets/school-career/approved-chart.webp','./assets/school-career/approved-deputy-card.webp','./assets/school-career/approved-deputy-scene.webp','./assets/school-career/approved-experiment.webp','./assets/school-career/approved-history.webp','./assets/school-career/approved-improvement-0.webp','./assets/school-career/approved-improvement-1.webp','./assets/school-career/approved-improvement-2.webp','./assets/school-career/approved-improvement-menu.webp','./assets/school-career/approved-management-menu.webp','./assets/school-career/approved-materials.webp','./assets/school-career/approved-methods.webp','./assets/school-career/approved-parents-card.webp','./assets/school-career/approved-parents-scene.webp','./assets/school-career/approved-principal-card.webp','./assets/school-career/approved-principal-scene.webp','./assets/school-career/approved-project.webp','./assets/school-career/approved-projector.webp','./assets/school-career/approved-promotion-0.webp','./assets/school-career/approved-promotion-1.webp','./assets/school-career/approved-promotion-2.webp','./assets/school-career/approved-promotion-3.webp','./assets/school-career/approved-sports-card.webp','./assets/school-career/approved-sports-scene.webp','./assets/school-career/approved-sports.webp','./assets/school-career/attendance-project.webp','./assets/school-career/attendance-ranking.webp','./assets/school-career/attendance-support.webp','./assets/school-career/classroom.webp','./assets/school-career/deputy-agreement.webp','./assets/school-career/deputy-interview.webp','./assets/school-career/deputy-separate.webp','./assets/school-career/experiment-note.webp','./assets/school-career/experiment-recheck.webp','./assets/school-career/experiment-retest.webp','./assets/school-career/experiment-scene.webp','./assets/school-career/grade-copy.webp','./assets/school-career/grade-feedback.webp','./assets/school-career/grade-goal.webp','./assets/school-career/grade-meeting.webp','./assets/school-career/leadership-assessment.webp','./assets/school-career/leadership-evidence.webp','./assets/school-career/leadership-scores.webp','./assets/school-career/management-results.webp','./assets/school-career/management-review.webp','./assets/school-career/management-tally.webp','./assets/school-career/open-class-example.webp','./assets/school-career/open-class-groups.webp','./assets/school-career/open-class-plan.webp','./assets/school-career/principal-interview.webp','./assets/school-career/principal-plan.webp','./assets/school-career/principal-wishlist.webp','./assets/school-career/skill-administration.webp','./assets/school-career/skill-communication.webp','./assets/school-career/skill-instruction.webp','./assets/school-career/teacher-apartment.webp','./assets/school-career/teacher-overview.webp','./assets/school-career/teacher-portrait.webp','./assets/school-career/teaching-feedback.webp','./assets/school-career/teaching-hours.webp','./assets/school-career/teaching-review.webp','./assets/school-career/work-administration.webp','./assets/school-career/work-card.webp','./assets/school-career/work-classroom.webp','./assets/school-career/work-communication.webp','./assets/school-career/work-instruction.webp');
ASSETS.push('./assets/map-life/coffee-confirmed.webp', ...['hero','blend','treasuryfund','income'].map(id=>'./assets/finance/fund-approved/chooser-'+id+'.webp'));
ASSETS.push('./assets/career-learning-20261115/education-route-banner.webp','./assets/career-learning-20261115/education-route-aa.webp','./assets/career-learning-20261115/education-route-bachelor.webp');
ASSETS.push('./assets/hobbies/events/drawing-invite-painted-20261118.webp');
ASSETS.push('./assets/small-opportunities/reviewed/school-flat-buy.webp','./assets/small-opportunities/reviewed/school-flat-buy-receipt.webp','./assets/small-opportunities/reviewed/school-flat-lease-receipt.webp','./assets/small-opportunities/reviewed/school-flat-early-exit.webp','./assets/small-opportunities/reviewed/school-flat-early-exit-receipt.webp','./assets/small-opportunities/reviewed/river-home-buy.webp','./assets/small-opportunities/reviewed/river-home-buyer.webp','./assets/small-opportunities/reviewed/river-home-sale-receipt.webp','./assets/small-opportunities/reviewed/river-home-buy-receipt.webp','./assets/small-opportunities/reviewed/corner-shop-buy.webp','./assets/small-opportunities/reviewed/corner-shop-buyer.webp','./assets/small-opportunities/reviewed/corner-shop-sale-receipt.webp','./assets/small-opportunities/reviewed/corner-shop-buy-receipt.webp','./assets/small-opportunities/reviewed/town-dividend-buy.webp','./assets/small-opportunities/reviewed/town-dividend-buyer.webp','./assets/small-opportunities/reviewed/town-dividend-buy-receipt.webp','./assets/small-opportunities/reviewed/town-dividend-sale-receipt.webp','./assets/small-opportunities/reviewed/bluestone-bookshop-buy.webp','./assets/small-opportunities/reviewed/bluestone-bookshop-buyer.webp','./assets/small-opportunities/reviewed/bluestone-bookshop-buy-receipt.webp','./assets/small-opportunities/reviewed/bluestone-bookshop-sale-receipt.webp','./assets/small-opportunities/reviewed/town-water-sale-receipt.webp','./assets/small-opportunities/reviewed/town-water-buy-receipt.webp','./assets/small-opportunities/reviewed/river-stock-sale-receipt.webp','./assets/small-opportunities/reviewed/river-fund-sale-receipt-v2.webp','./assets/small-opportunities/reviewed/steady-fund-sale-receipt.webp','./assets/small-opportunities/reviewed/valley-stock-sale-receipt.webp','./assets/small-opportunities/reviewed/river-stock-buy-receipt.webp','./assets/small-opportunities/reviewed/flower-equity-sale-receipt.webp','./assets/small-opportunities/reviewed/flower-equity-buy-receipt.webp','./assets/small-opportunities/reviewed/river-fund-buy-receipt.webp','./assets/small-opportunities/reviewed/steady-fund-buy-receipt.webp','./assets/small-opportunities/reviewed/valley-stock-buy-receipt.webp','./assets/small-opportunities/reviewed/library-bond-sale-receipt.webp','./assets/small-opportunities/reviewed/library-bond-receipt.webp','./town-market.js?v=map-income-v5','./assets/finance/map-river-stock-buy.webp','./assets/finance/map-river-stock-sell.webp','./assets/finance/map-river-fund-buy.webp','./assets/finance/map-river-fund-sell.webp','./assets/finance/map-river-home-buy.webp','./assets/finance/map-river-home-sell.webp','./assets/finance/map-corner-shop-buy.webp','./assets/finance/map-corner-shop-sell.webp','./assets/finance/map-flower-equity-buy.webp','./assets/finance/map-flower-equity-sell.webp');
ASSETS.push('./town-projects.js?v=map-income-v5','./assets/finance/big-orchard.webp','./assets/finance/big-advertising.webp','./assets/finance/big-postoffice.webp','./assets/finance/big-chamber.webp','./assets/finance/big-charging.webp','./assets/finance/big-truck.webp','./assets/finance/big-vending.webp','./assets/finance/big-auction.webp','./assets/finance/big-laundry-equipment.webp','./assets/finance/big-station-lockers.webp','./assets/finance/big-community-solar.webp','./assets/finance/big-book-clearance.webp','./assets/finance/big-subscription-takeover.webp');
ASSETS.push('./assets/finance/weekend-coffee-stall.webp','./assets/finance/weekend-pet-photos.webp','./assets/finance/bakery-group-buy.webp');
ASSETS.push('./assets/finance/scene-freelance.webp','./assets/finance/scene-photo.webp','./assets/finance/scene-editing.webp','./assets/finance/scene-stall.webp','./assets/finance/scene-rental.webp','./assets/finance/scene-school-application.webp','./assets/finance/scene-station-renewal.webp','./assets/finance/scene-station-application.webp','./assets/finance/scene-station-renovation.webp');
ASSETS.push('./assets/finance/map-school-flat-early-exit.webp','./assets/finance/map-station-shop-renovation.webp','./assets/finance/map-flower-holiday-order.webp');
ASSETS.push('./assets/finance/map-school-flat-buy.webp','./assets/finance/map-school-flat-lease.webp','./assets/finance/map-station-shop-buy.webp','./assets/finance/map-station-shop-lease.webp','./assets/finance/map-steady-fund-buy.webp','./assets/finance/map-steady-fund-sell.webp','./assets/finance/map-valley-stock-buy.webp','./assets/finance/map-valley-stock-sell.webp','./assets/finance/map-valley-buyer-crayon.webp');
ASSETS.push('./section-menus.css?v=20261122-confirmed-set1','./assets/finance/paid-user-interview.webp','./assets/finance/weekend-tutor.webp');
ASSETS.push('./assets/finance/opportunity-repair.webp','./assets/finance/opportunity-craft.webp','./assets/finance/opportunity-garden.webp','./assets/finance/opportunity-resale.webp','./assets/finance/opportunity-design.webp','./assets/finance/opportunity-sound.webp');
ASSETS.push('./assets/finance/bond-receipt-20261209/purchased.png');
ASSETS.push(...[6,12,36,60].map(months=>'./assets/finance/bond-buy-20261209/'+months+'.png'));
ASSETS.push(...['market','blend','treasuryfund','income'].map(id=>'./assets/finance/fund-redraw-20261209/'+id+'.png'));
ASSETS.push('./fund-pages.css?v=20261218-fund-receipts1','./fund-pages.js?v=20261218-fund-input1','./assets/finance/fund-paper.webp');
ASSETS.push(...['market','holdings','position','add','reduce','all','plaque','leaf'].map(name=>'./assets/finance/fund-approved/'+name+'.webp'));
ASSETS.push('./stock-pages.css?v=20261218-fund-followup1','./stock-pages.js?v=20261218-stock-add-reviewed1','./assets/finance/stock-paper.webp','./assets/finance/stock-market-scene.webp','./assets/finance/nova-buy-crayon.webp','./assets/finance/harbor-buy-crayon.webp','./assets/finance/blue-buy-crayon.webp','./assets/finance/orbit-buy-crayon.webp','./assets/finance/care-buy-crayon.webp');
ASSETS.push('./bond-pages.css?v=20261218-bond-floating1','./assets/finance/bond-market-scene.webp','./assets/finance/bond-paper.webp','./assets/finance/bond-purchased-paper.webp');
ASSETS.push('./map-life.js?v=20261217-life-books-approved1', './map-life.css?v=20261217-life-no-outer-art1', './assets/map-life/late-card.png',
 ...['phone','photo','selected','email'].map(id=>'./assets/map-life/'+id+'-card.webp'), ...'coffee books late phone stoodUp tooth community movie cake paving photo selected email oldFriend reader today noSlot booking volunteer'.split(' ').map(id=>'./assets/map-life/'+id+'.webp'));
ASSETS.push(...["./cafe-equity.js?v=month-pay2", "./cafe-equity-pages.js?v=20261207-cafe-delegation1", "./cafe-equity.css?v=20261119-storefront1", "./assets/career-learning-20261115/partner-holdings.webp", "./assets/career-learning-20261115/partner-increase.webp", "./assets/career-events-20261116/manager-equipment-painted-batch8-20261117.webp","./assets/career-learning-20261115/cafe-storefront-equity.webp","./assets/career-learning-20261115/partner-invitation.webp", "./assets/career-learning-20261115/partner-manage.webp", "./assets/career-learning-20261115/partner-purchase.webp", "./assets/career-learning-20261115/partner-sell.webp"]);
ASSETS.push('./assets/career-events-20261116/manager-decline-c-followup-20261118.webp');
ASSETS.push("./save-slots.js?v=20261112-slots1","./save-slots.css?v=20261112-slots1","./entry-screen.css?v=20261121-picturebook1","./entry-screen.js?v=20261112-entry1","./assets/home/wealth-life-cover-20261112.webp","./assets/home/wealth-life-cover-window-20261117.webp","./assets/relationships/cards/classmate-01-library-new-contact.webp","./assets/relationships/cards/classmate-01-library.webp","./assets/relationships/cards/classmate-02-borrow-notes.webp","./assets/relationships/cards/classmate-03-presentation.webp","./assets/relationships/cards/classmate-04-after-class-snack.webp","./assets/relationships/cards/classmate-05-study-plan-choice-layout.webp","./assets/relationships/cards/coworker-01-after-work.webp","./assets/relationships/cards/coworker-02-snack.webp","./assets/relationships/cards/coworker-03-bookshelf.webp","./assets/relationships/cards/coworker-04-order.webp","./assets/relationships/cards/coworker-05-side-job.webp","./assets/relationships/cards/landlord-01-chat.webp","./assets/relationships/cards/landlord-02-beef.webp","./assets/relationships/cards/landlord-03-plants.webp","./assets/relationships/cards/landlord-04-aircon-failure.webp","./assets/relationships/cards/landlord-04-aircon-main.webp","./assets/relationships/cards/landlord-04-aircon-success.webp","./assets/relationships/cards/manager-01-care.webp","./assets/relationships/cards/manager-02-experience.webp","./assets/relationships/cards/manager-03-tasting.webp","./assets/relationships/cards/manager-04-bonus.webp","./assets/relationships/cards/manager-05-ride.webp","./assets/relationships/cards/petfriend-01-chat.webp","./assets/relationships/cards/petfriend-02-organizer.webp","./assets/relationships/cards/petfriend-03-shop.webp","./assets/relationships/cards/petfriend-04-late-arrival.webp","./assets/relationships/cards/petfriend-05-cafe-day-job.webp");
ASSETS.push(...["./education-plans.js?v=pt-career1", "./education-pages.js?v=pt-career1", "./education-pages.css?v=20261214-study-progress-art1", "./assets/education/associate-enrollment-preview.webp", "./assets/education/associate-graduation-preview.webp", "./assets/education/associate-progress-arrangement-label-preview.webp", "./assets/education/bachelor-enrollment-preview.webp", "./assets/education/cancel-enrollment-refund-preview.webp", "./assets/education/change-study-arrangement-preview.webp", "./assets/education/doctorate-enrollment-preview.webp", "./assets/education/master-enrollment-preview.webp", "./assets/education/pause-study-confirmation-preview.webp", "./assets/education/paused-study-progress-preview.webp", "./assets/education/resume-study-confirmation-preview.webp", "./assets/education/withdraw-study-confirmation-preview.webp"]);
ASSETS.push(...["./hobby-learning.js?v=nail-review2", "./hobby-pages.js?v=chef-beef-repeat-recovery1", "./hobby-pages.css?v=chef-beef-repeat-recovery1", "./assets/hobbies/coffee-tasting-10xp-confirmed.webp", "./assets/hobbies/baking-confirmed.webp", "./assets/hobbies/photography-confirmed.webp", "./assets/hobbies/drawing-confirmed.webp", "./assets/hobbies/latte-art-confirmed.webp", "./assets/hobbies/pour-over-confirmed.webp"]);
ASSETS.push(...["./assets/relationships/cards/manager-experience-20261113.webp", "./assets/relationships/cards/manager-tasting-20261113.webp", "./assets/relationships/cards/manager-bonus-20261113.webp", "./assets/relationships/cards/manager-pickup-20261113.webp", "./assets/relationships/cards/manager-extra-shifts-20261113.webp", "./assets/relationships/cards/coworker-chat-20261113.webp", "./assets/relationships/cards/coworker-snack-20261113.webp", "./assets/relationships/cards/coworker-bookshelf-20261113.webp", "./assets/relationships/cards/coworker-job-20261113.webp", "./assets/relationships/cards/moving-meal-20261113.webp", "./assets/relationships/cards/landlord-chat-20261113.webp", "./assets/relationships/cards/landlord-plants-20261113.webp", "./assets/relationships/cards/landlord-aircon-20261113.webp", "./assets/relationships/cards/success-20261113.webp", "./assets/relationships/cards/failure-20261113.webp", "./assets/relationships/cards/classmate-library-20261113.webp", "./assets/relationships/cards/classmate-presentation-20261113.webp", "./assets/relationships/cards/classmate-snack-20261113.webp", "./assets/relationships/cards/classmate-plan-20261113.webp", "./assets/relationships/cards/petfriend-chat-20261113.webp", "./assets/relationships/cards/petfriend-organizer-20261113.webp", "./assets/relationships/cards/petfriend-late-20261113.webp", "./assets/pets/care-coupon-preview-20261113.webp"]);
ASSETS.push(...["./shared-interest-card-data.js?v=nail-review2", "./shared-interest-selection.js?v=nail-review2", "./shared-interest-cards.js?v=nail-review2", "./shared-interest-pages.js?v=nail-review2", "./shared-interest-pages.css?v=nail-review2", "./assets/hobbies/events/tasting-invite.webp", "./assets/hobbies/events/tasting-notes.webp", "./assets/hobbies/events/tasting-news.webp", "./assets/hobbies/events/tasting-queue.webp", "./assets/hobbies/events/tasting-queue-queue.webp", "./assets/hobbies/events/tasting-queue-no-queue.webp", "./assets/hobbies/events/tasting-queue-no-suitable-cafe.webp", "./assets/hobbies/events/tasting-compare.webp", "./assets/hobbies/events/baking-invite.webp", "./assets/hobbies/events/baking-decoration.webp", "./assets/hobbies/events/baking-treat.webp", "./assets/hobbies/events/baking-burnt.webp", "./assets/hobbies/events/baking-cake.webp", "./assets/hobbies/events/photography-invite.webp", "./assets/hobbies/events/photography-composition.webp", "./assets/hobbies/events/photography-share.webp", "./assets/hobbies/events/photography-rain.webp", "./assets/hobbies/events/photography-dusk.webp", "./assets/hobbies/events/drawing-invite.webp", "./assets/hobbies/events/drawing-sketch.webp", "./assets/hobbies/events/drawing-card.webp", "./assets/hobbies/events/drawing-colors.webp", "./assets/hobbies/events/drawing-town.webp"]);
ASSETS.push(...["./presentation.css?v=20261209-room-menu1", "./paper.css?v=20261124-confirmed-redraws1", "./shift-lead.css?v=28.3-internal1", "./room.css?v=server-homes1", "./career-selection.css?v=server-overview3", "./painted-pages.css?v=housing-art-restore1", "./family-home.css?v=20261202-shared-batch1", "./pet-adoption-entry.css?v=20261105-petcard2", "./pet-pages.css?v=corgi-coupon-confirm1", "./pet-events.css?v=20261215-confirmed-map1", "./entry-screen.css?v=20261121-picturebook1", "./save-slots.css?v=20261112-slots1", "./core.js?v=pt-mha-map13", "./presentation.js?v=real-estate-start1", "./flow.js?v=pt-home-relations1", "./journey.js?v=dream-cashflow-preview2", "./batch.js?v=pt-mha-map13", "./revision.js?v=map-income-v1", "./annual.js?v=nail-review2", "./town.js?v=fast-career-pawn1", "./coffee.js?v=estate-skills1", "./shift-lead.js?v=20261214-month-leave1", "./coffee-career.js?v=20261128-coffee-pay1", "./recovery-rules.js?v=28.3-internal1", "./time-ledger.js?v=20261215-time-accounting1", "./time-flow.js?v=pt-mha-map13", "./medical-insurance.js?v=20261215-medical-cards1", "./recovery-ui.js?v=20261122-hide-rule-tips1", "./pet-health.js?v=20261107-petdeadline1", "./pet-care.js?v=20261113-review1", "./necessary-bills.js?v=20261124-premium-required1", "./housing-lease.js?v=school-renewal1", "./coffee-salary.js?v=20261119-equity1", "./rest-state.js?v=20261215-doctor-leave1", "./four-state.js?v=28.3-internal1", "./financial-crisis.js?v=20261122-finance-saves1", "./release-info.js?v=20261124-release-metadata1", "./career-selection.js?v=server-overview3", "./room.js?v=estate-release1", "./housing-bills.js?v=20261124-direct-rent1", "./painted-pages.js?v=estate-release1", "./family-events.js?v=20261214-housing-rate1", "./shared-events.js?v=20261214-housing-rate1", "./apartment-events.js?v=20261214-housing-rate1", "./studio-events.js?v=20261214-housing-rate1", "./housing-time-debt.js?v=20261209-apartment-approved2", "./family-home.js?v=server-shifts1", "./pet-adoption-entry.js?v=20261107-petdeadline1", "./pet-basic-fees.js?v=20261106-petaudit1", "./pet-insurance.js?v=20261107-petpremium55", "./pet-pages.js?v=pet-coupon-confirm-all1", "./pet-event-cards.js?v=20261107-spider120", "./pet-events.js?v=20261207-event-layout1", "./pet-events-ui.js?v=estate-boss1", "./relationship-pages.css?v=pt-mha-map13", "./relationship-rules.js?v=estate-release1", "./relationship-avatars.js?v=20261217-nurse-rel7", "./hobby-learning.js?v=nail-review2", "./relationship-ui.js?v=estate-release1", "./relationship-card-data.js?v=estate-life1", "./teacher-card-data.js?v=pt-mha-map13", "./relationship-life-cards.js?v=pt-mha-map13", "./relationship-life-ui.js?v=pt-mha-map13", "./entry-screen.js?v=20261112-entry1", "./save-slots.js?v=20261112-slots1", "./education-pages.css?v=20261214-study-progress-art1", "./education-plans.js?v=pt-career1", "./teacher-relationships.js?v=pt-home-relations1", "./education-monthly.js?v=pt-career1", "./education-pages.js?v=pt-career1", "./hobby-pages.css?v=chef-beef-repeat-recovery1", "./hobby-pages.js?v=chef-beef-repeat-recovery1", "./shared-interest-pages.css?v=nail-review2", "./shared-interest-card-data.js?v=nail-review2", "./shared-interest-selection.js?v=nail-review2", "./shared-interest-cards.js?v=nail-review2", "./shared-interest-pages.js?v=nail-review2", "./assets/relationships/avatars/teacher-female-01.webp", "./assets/relationships/avatars/teacher-female-02.webp", "./assets/relationships/avatars/teacher-female-03.webp", "./assets/relationships/avatars/teacher-female-04.webp", "./assets/relationships/avatars/teacher-female-05.webp", "./assets/relationships/avatars/teacher-male-01.webp", "./assets/relationships/avatars/teacher-male-02.webp", "./assets/relationships/avatars/teacher-male-03.webp", "./assets/relationships/avatars/teacher-male-04.webp", "./assets/relationships/avatars/teacher-male-05.webp", "./assets/relationships/cards/teacher-01-after-class-question-20261113.webp", "./assets/relationships/cards/teacher-02-assignment-encouragement-20261113.webp", "./assets/relationships/cards/teacher-03-revise-assignment-20261113.webp", "./assets/relationships/cards/teacher-04-campus-lecture-20261113.webp", "./assets/education/bachelor-monthly-header.webp", "./assets/education/master-monthly-header.webp", "./assets/education/doctorate-monthly-header.webp", "./assets/education/transfer-aa-monthly-header.webp"]);
ASSETS.push(...["./career-learning.css?v=server-shifts1", "./career-learning-rules.js?v=20261207-career-review1", "./career-learning-integration.js?v=20261213-teacher-rules2", "./career-learning-pages.js?v=pt-mha-map13", "./assets/career-learning-20261115/manager-promotion.webp", "./assets/career-learning-20261115/skills.webp", "./assets/career-learning-20261115/career.webp", "./assets/career-learning-20261115/resignation.webp", "./assets/career-learning-20261115/learning.webp", "./assets/career-learning-20261115/shift-promotion.webp", "./assets/career-learning-20261115/adjustment.webp", "./assets/career-learning-20261115/hobbies.webp", "./assets/career-learning-20261115/education.webp", "./assets/career-learning-20261115/landlord-introduction.webp", "./assets/career-learning-20261115/management.webp", "./assets/career-learning-20261115/income.webp"]);
ASSETS.push(...["./career-event-pages.css?v=20261216-partner-confirmed-set1", "./career-event-data.js?v=20261120-partner-release1", "./career-event-rules.js?v=20261207-cafe-shareholding2", "./career-event-integration.js?v=20261215-coffee-mixed1", "./career-event-pages.js?v=20261216-partner-confirmed-set1", "./assets/career-events-20261116/barista-busy.webp", "./assets/career-events-20261116/barista-cut.webp", "./assets/career-events-20261116/barista-departure.webp", "./assets/career-events-20261116/barista-staff.webp", "./assets/career-events-20261116/barista-tip.webp", "./assets/career-events-20261116/manager-decline-a-failure.webp", "./assets/career-events-20261116/manager-decline-a-success.webp", "./assets/career-events-20261116/manager-decline-b-failure.webp", "./assets/career-events-20261116/manager-decline-b-success.webp", "./assets/career-events-20261116/manager-decline.webp", "./assets/career-events-20261116/manager-departure.webp", "./assets/career-events-20261116/manager-equipment.webp", "./assets/career-events-20261116/manager-excellent.webp", "./assets/career-events-20261116/manager-research-a-failure.webp", "./assets/career-events-20261116/manager-research-a-success.webp", "./assets/career-events-20261116/manager-research-b-failure.webp", "./assets/career-events-20261116/manager-research-b-success.webp", "./assets/career-events-20261116/manager-research.webp", "./assets/career-events-20261116/shift-acting-failure.webp", "./assets/career-events-20261116/shift-acting-success.webp", "./assets/career-events-20261116/shift-acting.webp", "./assets/career-events-20261116/shift-complaint-failure.webp", "./assets/career-events-20261116/shift-complaint-success.webp", "./assets/career-events-20261116/shift-complaint.webp", "./assets/career-events-20261116/shift-praise.webp", "./assets/career-events-20261116/shift-schedule-failure.webp", "./assets/career-events-20261116/shift-schedule-success.webp", "./assets/career-events-20261116/shift-schedule.webp", "./assets/career-events-20261116/shift-training.webp"]);
ASSETS.push('./assets/career-learning-20261115/skill-thumbnails-confirmed.png');
ASSETS.push('./assets/career-events-20261116/barista-cut-followup.webp');
ASSETS.push('./assets/career-learning-20261115/career-cafe-20261117.webp');
ASSETS.push("./assets/career/town-painted-20261117.webp", "./assets/pages/rest-corgi-20261117.webp", "./assets/career-events-20261116/barista-cut-painted-20261117.webp", "./assets/career-events-20261116/barista-cut-followup-painted-20261117.webp");
ASSETS.push("./assets/career-events-20261116/barista-busy-painted-batch2-20261117.webp", "./assets/career-events-20261116/barista-departure-painted-batch2-20261117.webp", "./assets/career-events-20261116/barista-staff-painted-batch2-20261117.webp", "./assets/career-events-20261116/barista-tip-painted-batch2-20261117.webp");
ASSETS.push("./assets/career-events-20261116/shift-schedule-painted-batch3-20261117.webp", "./assets/career-events-20261116/shift-schedule-success-painted-batch3-20261117.webp", "./assets/career-events-20261116/shift-schedule-failure-painted-batch3-20261117.webp", "./assets/career-events-20261116/shift-training-painted-batch3-20261117.webp");
ASSETS.push(...["./assets/career-learning-20261115/education-tile.webp", "./assets/career-learning-20261115/hobbies-tile.webp", "./assets/career-learning-20261115/income-banner.webp", "./assets/career-learning-20261115/learning-banner.webp", "./assets/career-learning-20261115/skills-tile.webp"]);
ASSETS.push('./assets/finance/gold-overview-crayon.webp','./assets/finance/gold-buy.webp','./assets/finance/retirement-desk.webp','./assets/finance/retirement-ira.webp','./assets/finance/retirement-withdraw.webp','./assets/finance/retirement-receipt.webp','./finance-ledger.js?v=server-shifts1','./finance-pages.js?v=bill-flow1','./finance-pages.css?v=20261218-auto-invest-summary1',
 ...['desk','ledger','assets','savings','bank','insurance','paper','bill-desk','bill-cash','bill-coins','bill-house','asset-scene','asset-cash','asset-investments','asset-property','asset-accounts','savings-scene','emergency-scene','cd-scene','etf-scene','etf-sp500-scene','etf-buy-scene','etf-buy-success-scene','etf-sell-scene','etf-settings-scene','etf-ustotal-scene','etf-international-scene','etf-world-scene','etf-smallcap-scene','etf-emerging-scene'].map(name=>'./assets/finance/'+name+'.webp'));
ASSETS.push(...['economy','standard','premium','luxury'].map(name=>'./assets/property/'+name+'.webp'));
ASSETS.push("./assets/relationships/cards/success-20261113-art.webp","./assets/relationships/cards/failure-20261113-art.webp","./assets/home/wealth-life-cover-riverside-town-20261121.webp");
ASSETS.push(...['latte','pourOver','customer-service','management'].map(name=>'./assets/skill-scenes/soft/'+name+'.webp'));
ASSETS.push(...['cafe','latte','pourOver','customer-service','management'].map(name=>'./assets/career-crayon/'+name+'.webp'));
ASSETS.push(...['freelance','photo','editing','stall','rental','volunteer','tutor','repair','craft','market-research','garden','resale','design','sound','microcompany','laundryshare','parking','website','fast-apartments','fast-shops','fast-logistics','fast-digital','fast-clinic','fast-commercial'].map(id=>'./assets/opportunity-results/'+id+'.webp'));
ASSETS.push(...['tasting','baking','photography','drawing','pourOver','customer-service','management'].map(id=>'./assets/practice-crayon/'+id+'.webp'));
ASSETS.push(...["./school-map-card-data.js?v=20261211-school-map1", "./school-map-cards.js?v=principal-soft-g2", "./assets/hobbies/gardening-crayon.webp", "./assets/hobbies/personal-reading-crayon.webp", "./assets/career/town-stepping-stones/teacher.webp", "./assets/school-career/map/bean-sprouts.webp", "./assets/school-career/map/campus-open-day.webp", "./assets/school-career/map/group-discussion.webp", "./assets/school-career/map/handmade-card.webp", "./assets/school-career/map/open-lesson-help.webp", "./assets/school-career/map/parent-ranking.webp", "./assets/school-career/map/recess-play-together.webp", "./assets/school-career/map/printer-jam.webp", "./assets/school-career/map/rain-recess.webp", "./assets/school-career/map/transfer-breakfast.webp", "./assets/school-career/map/weekend-grading.webp"]);
ASSETS.push(...["./assets/school-career/map/computer-lab.webp", "./assets/school-career/map/exchange-bus.webp", "./assets/school-career/map/grading-standard.webp", "./assets/school-career/map/hallway-display.webp", "./assets/school-career/map/lunch-venue.webp", "./assets/school-career/map/lunchtime-library.webp", "./assets/school-career/map/makeup-test.webp", "./assets/school-career/map/proposal-rejected.webp", "./assets/school-career/map/typhoon-notice.webp", "./assets/school-career/map/venue-closure.webp"]);
ASSETS.push(...["./assets/school-career/map/principal-accessible-stage.webp", "./assets/school-career/map/principal-press-visit.webp", "./assets/school-career/map/principal-teacher-vacancy.webp", "./assets/school-career/map/principal-campus-budget.webp", "./assets/school-career/map/principal-homework-trial.webp"]);
ASSETS.push(...["./assets/relationships/redraw/coworker-bookshelf.webp", "./assets/relationships/redraw/coworker-chat.webp", "./assets/relationships/redraw/coworker-job.webp", "./assets/relationships/redraw/coworker-order.webp", "./assets/relationships/redraw/coworker-snack.webp", "./assets/relationships/redraw/manager-bonus.webp", "./assets/relationships/redraw/manager-care.webp", "./assets/relationships/redraw/manager-experience.webp", "./assets/relationships/redraw/manager-extra-shifts.webp", "./assets/relationships/redraw/manager-pickup.webp", "./assets/relationships/redraw/manager-tasting.webp", "./assets/relationships/redraw/moving-meal.webp", "./assets/relationships/redraw/petfriend-chat.webp", "./assets/relationships/redraw/petfriend-job.webp", "./assets/relationships/redraw/petfriend-late.webp", "./assets/relationships/redraw/petfriend-organizer.webp", "./assets/relationships/redraw/petfriend-shop.webp"]);
ASSETS.push('./assets/hobby-review/stat-time.webp','./assets/hobby-review/stat-cost.webp','./assets/hobby-review/stat-energy.webp','./assets/approved-skills/leaf.webp','./assets/hobby-review/stat-happiness.webp','./assets/hobby-review/stat-stress.webp');
ASSETS.push(...['dog','cat','crocodile','gecko','spider','tortoise','chameleon','fee-icons'].map(id=>'./assets/pets/adoption-redraw/'+id+'.webp'));
ASSETS.push('./dream-goals.js?v=20261128-slow-lane1');
ASSETS.push('./dream-opening.css?v=20261207-dream-stories1','./dream-opening.js?v=20261210-hospital1','./assets/dream-opening/icons.webp','./assets/dream-opening/paper.webp');
ASSETS.push(...["./room.css?v=server-homes1", "./family-home.css?v=20261202-shared-batch1", "./pet-pages.css?v=corgi-coupon-confirm1", "./entry-screen.css?v=20261128-confirmed-art1", "./event-card-style.css?v=20261128-confirmed-art1", "./core.js?v=pt-mha-map13", "./town-projects.js?v=map-income-v5", "./town-market.js?v=map-income-v5", "./town.js?v=fast-career-pawn1", "./recovery-ui.js?v=20261128-confirmed-art1", "./room.js?v=estate-release1", "./family-home.js?v=server-shifts1", "./pet-events-ui.js?v=estate-boss1", "./relationship-ui.js?v=estate-release1", "./relationship-life-ui.js?v=pt-mha-map13", "./save-slots.js?v=20261128-confirmed-art1", "./education-pages.js?v=pt-career1", "./shared-interest-pages.js?v=nail-review2", "./career-event-data.js?v=20261206-barista-review2", "./finance-pages.css?v=20261218-auto-invest-summary1", "./finance-pages.js?v=bill-flow1", "./map-life.js?v=20261217-life-books-approved1", "./school-map-cards.js?v=principal-soft-g2", "./assets/confirmed-20261128/apartment-flowers.webp", "./assets/confirmed-20261128/barista-tip.webp", "./assets/confirmed-20261128/cake.webp", "./assets/confirmed-20261128/coworker-bookshelf.webp", "./assets/confirmed-20261128/dog-surprise.webp", "./assets/confirmed-20261128/drawing-invite.webp", "./assets/confirmed-20261128/education-progress.webp", "./assets/confirmed-20261128/entry-cover.webp", "./assets/confirmed-20261128/family-lamplight.webp", "./assets/confirmed-20261128/finance-home.webp", "./assets/confirmed-20261128/finance-settlement.webp", "./assets/confirmed-20261128/group-discussion.webp", "./assets/confirmed-20261128/orchard.webp", "./assets/confirmed-20261128/partner-beans.webp", "./assets/confirmed-20261128/pet-care-fee.webp", "./assets/confirmed-20261128/recovery-arrangement.webp", "./assets/confirmed-20261128/recovery-execution.webp", "./assets/confirmed-20261128/relationship-directory.webp", "./assets/confirmed-20261128/room-apartment.webp", "./assets/confirmed-20261128/room-family.webp", "./assets/confirmed-20261128/room-shared.webp", "./assets/confirmed-20261128/room-studio.webp", "./assets/confirmed-20261128/save-slots.webp", "./assets/confirmed-20261128/school-flat-lease-application.webp", "./assets/confirmed-20261128/school-flat-purchase.webp", "./assets/confirmed-20261128/shared-cook.webp", "./assets/confirmed-20261128/studio-morning.webp", "./assets/confirmed-20261128/valley-buyer.webp", "./assets/confirmed-20261128/vehicle-owned-white-g.webp", "./assets/confirmed-20261128/vehicle-purchase.webp"]);
ASSETS.push('./assets/finance/fast-track-board-no-pawn.webp');
ASSETS.push('./assets/confirmed-20261128/studio-morning-crayon.webp');
ASSETS.push(...["./assets/confirmed-20261128/studio-cook-crayon.webp", "./assets/confirmed-20261128/studio-corner-crayon.webp", "./assets/confirmed-20261128/studio-cinema-crayon.webp", "./assets/confirmed-20261128/studio-tea-crayon.webp", "./assets/confirmed-20261128/studio-gaming-crayon.webp", "./assets/confirmed-20261128/studio-keepsake-crayon.webp", "./assets/confirmed-20261128/studio-rain-crayon.webp", "./assets/confirmed-20261128/studio-fridge-crayon.webp", "./assets/confirmed-20261128/studio-keys-crayon.webp", "./assets/confirmed-20261128/studio-call-crayon.webp", "./assets/confirmed-20261128/studio-noise-crayon.webp"]);
ASSETS.push('./assets/finance/paper.webp','./assets/pets/adoption-a/cat.webp','./assets/pets/adoption-a/chameleon.webp','./assets/pets/adoption-a/crocodile.webp','./assets/pets/adoption-a/dog.webp','./assets/pets/adoption-a/gecko.webp','./assets/pets/adoption-a/spider.webp','./assets/pets/adoption-a/tortoise.webp');
ASSETS.push('./assets/pets/clean-care-a-coupon.webp','./assets/pets/clean-care-a-portrait.webp','./assets/pets/clean-care-a-pro.webp','./assets/pets/clean-care-a-self.webp');
ASSETS.push('./assets/pets/treatment-dog.webp');
ASSETS.push(...["./assets/hobbies/events/crayon/reading-bookshop.webp", "./assets/hobbies/events/crayon/reading-film.webp", "./assets/hobbies/events/crayon/reading-restock.webp", "./assets/hobbies/events/crayon/reading-spoiler.webp", "./assets/hobbies/events/crayon/reading-thought.webp"]);
ASSETS.push('./assets/pets/treatment-clinic.webp','./assets/pets/treatment-leaf.webp','./assets/pets/treatment-icons.webp','./assets/pets/treatment-frame.webp');
ASSETS.push('./assets/pets/events/dog-unwell-clinic.webp','./assets/pets/events/dog-unwell-icons.webp','./assets/pets/events/dog-unwell-frame.webp');
ASSETS.push(
 './painted-pages.js?v=estate-release1',
 './town-projects.js?v=map-income-v5',
 './housing-lease.js?v=school-renewal1',
 './confirmed-finance-art.css?v=1',
 './confirmed-finance-art.js?v=1',
 './assets/confirmed-20261205/bankruptcy-confirmation.webp',
 './assets/confirmed-20261205/bankruptcy-game-over.webp',
 './assets/confirmed-20261205/bankruptcy-pet-placement.webp',
 './assets/confirmed-20261205/finance-annual-liquid-assets.webp',
 './assets/confirmed-20261205/finance-annual-liquidity-budget-cut.webp',
 './assets/confirmed-20261205/finance-annual-liquidity.webp',
 './assets/confirmed-20261205/finance-annual-pause.webp',
 './assets/confirmed-20261205/finance-annual-plan.webp',
 './assets/confirmed-20261205/finance-annual-progress.webp',
 './assets/confirmed-20261205/finance-annual-settlement.webp',
 './assets/confirmed-20261205/finance-annual-setup.webp',
 './assets/confirmed-20261205/finance-asset-sale-unsaved.webp',
 './assets/confirmed-20261205/finance-asset-sold.webp',
 './assets/confirmed-20261205/finance-cd-early-withdrawal.webp',
 './assets/confirmed-20261205/finance-gold-sale-preview.webp',
 './assets/confirmed-20261205/finance-loan-restructure-preview.webp',
 './assets/confirmed-20261205/finance-rental-sale-preview.webp',
 './assets/confirmed-20261205/finance-rental-sale-shortfall.webp',
 './assets/confirmed-20261205/finance-rental-sold.webp',
 './assets/confirmed-20261205/funding-assets.webp',
 './assets/confirmed-20261205/funding-options.webp',
 './assets/confirmed-20261205/housing-change-family.webp',
 './assets/confirmed-20261205/housing-change-shared.webp',
 './assets/confirmed-20261205/housing-change-studio.webp',
 './assets/confirmed-20261205/housing-handover.webp',
 './assets/confirmed-20261205/owner-home-handover.webp',
 './assets/confirmed-20261205/owner-home-move-in-scheduled.webp',
 './assets/confirmed-20261205/owner-home-overview.webp',
 './assets/confirmed-20261205/owner-home-purchase.webp',
 './assets/confirmed-20261205/owner-home-sale-preview.webp',
 './assets/confirmed-20261205/owner-home-sale-scheduled.webp',
 './assets/confirmed-20261205/owner-home-sell-or-replace.webp',
 './assets/confirmed-20261205/town-project-postoffice-decision.webp',
 './assets/confirmed-20261205/town-project-postoffice-rent.webp',
 './assets/confirmed-20261205/town-project-truck-decision.webp',
 './assets/confirmed-20261205/town-project-truck-repair-success.webp',
 './assets/confirmed-20261205/town-project-vending-decision.webp',
 './assets/confirmed-20261205/town-project-vending-restocked.webp'
);
ASSETS.push('./assets/pets/clinic/cat.webp','./assets/pets/clinic/chameleon.webp','./assets/pets/clinic/crocodile.webp','./assets/pets/clinic/gecko.webp','./assets/pets/clinic/spider.webp','./assets/pets/clinic/tortoise.webp');
ASSETS.push(...["./assets/school-career/map/teacher-word-relay.webp", "./assets/school-career/map/teacher-grading-correction.webp", "./assets/school-career/map/teacher-eight-minutes.webp", "./assets/school-career/map/teacher-writing-time.webp", "./assets/school-career/map/teacher-other-method.webp", "./assets/school-career/map/teacher-material-checklist.webp", "./assets/school-career/map/teacher-late-notice.webp"]);
ASSETS.push('./assets/relationships/redraw/coworker-chat-confirmed-20261207.webp', './assets/relationships/redraw/coworker-snack-confirmed-20261207.webp');
ASSETS.push(...["./assets/school-career/teacher-home-family.webp", "./assets/school-career/teacher-home-shared.webp", "./assets/school-career/teacher-home-studio.webp"]);
ASSETS.push('./assets/relationships/cards/coworker-chat-style-c.webp','./assets/relationships/cards/coworker-snack-style-c.webp','./assets/relationships/cards/coworker-bookshelf-style-c.webp','./assets/relationships/cards/coworker-order-style-c.webp','./assets/relationships/cards/coworker-job-style-c.webp');
ASSETS.push('./assets/school-career/teacher-rest.webp');
ASSETS.push('./assets/relationships/cards/petfriend-chat-style-a.webp','./assets/relationships/cards/petfriend-organizer-style-a.webp','./assets/relationships/cards/petfriend-shop-style-a.webp','./assets/relationships/cards/petfriend-late-style-a.webp','./assets/relationships/cards/petfriend-job-style-a.webp');
ASSETS.push('./assets/relationships/cards/regular-oat-meet-confirmed.webp','./assets/relationships/cards/regular-oat-taste-confirmed.webp','./assets/relationships/cards/regular-americano-meet-confirmed.webp','./assets/relationships/cards/regular-americano-peach-confirmed.webp','./assets/relationships/cards/regular-americano-bread-confirmed.webp');
ASSETS.push(...["./core.js?v=pt-mha-map13","./town-market.js?v=map-income-v5","./town.js?v=fast-career-pawn1","./small-opportunities.js?v=map-income-v5","./small-opportunity-cards.js?v=map-income-v2","./small-opportunities.css?v=opportunity-resume1","./assets/small-opportunities/bakery-bulk-cancelled.webp","./assets/small-opportunities/bakery-bulk-main.webp","./assets/small-opportunities/bakery-bulk-pause.webp","./assets/small-opportunities/bakery-bulk-success.webp","./assets/small-opportunities/craft-failure.webp","./assets/small-opportunities/craft-main.webp","./assets/small-opportunities/craft-success.webp","./assets/small-opportunities/design-failure.webp","./assets/small-opportunities/design-main.webp","./assets/small-opportunities/design-success.webp","./assets/small-opportunities/editing-failure.webp","./assets/small-opportunities/editing-main.webp","./assets/small-opportunities/editing-success.webp","./assets/small-opportunities/flower-equity-buy.webp","./assets/small-opportunities/flower-equity-buyer.webp","./assets/small-opportunities/freelance-failure.webp","./assets/small-opportunities/freelance-main.webp","./assets/small-opportunities/freelance-success.webp","./assets/small-opportunities/garden-failure.webp","./assets/small-opportunities/garden-main.webp","./assets/small-opportunities/garden-success.webp","./assets/small-opportunities/market-research-failure.webp","./assets/small-opportunities/market-research-main.webp","./assets/small-opportunities/market-research-success.webp","./assets/small-opportunities/pet-photos-main.webp","./assets/small-opportunities/pet-photos-success.webp","./assets/small-opportunities/photo-cancelled.webp","./assets/small-opportunities/photo-failure.webp","./assets/small-opportunities/photo-main.webp","./assets/small-opportunities/photo-pause.webp","./assets/small-opportunities/photo-success.webp","./assets/small-opportunities/rental-failure.webp","./assets/small-opportunities/rental-main.webp","./assets/small-opportunities/rental-success.webp","./assets/small-opportunities/repair-failure.webp","./assets/small-opportunities/repair-main.webp","./assets/small-opportunities/repair-success.webp","./assets/small-opportunities/resale-main.webp","./assets/small-opportunities/resale-success.webp","./assets/small-opportunities/river-fund-buy.webp","./assets/small-opportunities/river-fund-buyer.webp","./assets/small-opportunities/river-stock-buy.webp","./assets/small-opportunities/river-stock-buyer.webp","./assets/small-opportunities/sound-failure.webp","./assets/small-opportunities/sound-main.webp","./assets/small-opportunities/sound-success.webp","./assets/small-opportunities/steady-fund-buy.webp","./assets/small-opportunities/steady-fund-buyer.webp","./assets/small-opportunities/tutor-failure.webp","./assets/small-opportunities/tutor-main.webp","./assets/small-opportunities/tutor-success.webp","./assets/small-opportunities/valley-stock-buy.webp","./assets/small-opportunities/valley-stock-buyer.webp","./assets/small-opportunities/weekend-coffee-failure.webp","./assets/small-opportunities/weekend-coffee-main.webp","./assets/small-opportunities/weekend-coffee-success.webp"]);
ASSETS.push('./assets/barista-painted/tip.webp');
ASSETS.push(...["./assets/small-opportunities/ice-cream-freezer-approved.png", "./assets/small-opportunities/breakfast-pickup-approved.png", "./assets/small-opportunities/flower-stand-approved.png"]);
ASSETS.push(...["./assets/small-opportunities/dryer-partnership-approved.png", "./assets/small-opportunities/community-lockers-approved.png", "./assets/small-opportunities/apartment-coffee-approved.png", "./assets/small-opportunities/market-tents-approved.png"]);
ASSETS.push('./assets/finance/gold-buy-button.webp','./assets/finance/gold-buy-card-paper.webp','./assets/finance/gold-overview-card-paper.webp','./assets/finance/gold-sale-card-paper.webp','./assets/finance/gold-sale-receipt-paper.webp');
ASSETS.push(...['icon','title','underline'].map(part=>'./assets/hobby-cards-confirmed/cooking-row-'+part+'.webp'));
ASSETS.push('./assets/school-career/map-c/bean-sprouts.webp', './assets/school-career/map-c/campus-open-day.webp', './assets/school-career/map-c/computer-lab.webp', './assets/school-career/map-c/exchange-bus.webp', './assets/school-career/map-c/grading-standard.webp', './assets/school-career/map-c/group-discussion.webp', './assets/school-career/map-c/hallway-display.webp', './assets/school-career/map-c/handmade-card.webp', './assets/school-career/map-c/lunch-venue.webp', './assets/school-career/map-c/lunchtime-library.webp', './assets/school-career/map-c/makeup-test.webp', './assets/school-career/map-c/open-lesson-help.webp', './assets/school-career/map-c/parent-ranking.webp', './assets/school-career/map-c/pencil-case.webp', './assets/school-career/map-c/pencil.webp', './assets/school-career/map-c/principal-accessible-stage.webp', './assets/school-career/map-c/principal-campus-budget-canteen.webp', './assets/school-career/map-c/principal-campus-budget-followup.webp', './assets/school-career/map-c/principal-campus-budget-track.webp', './assets/school-career/map-c/principal-campus-budget.webp', './assets/school-career/map-c/principal-homework-trial.webp', './assets/school-career/map-c/principal-press-visit-followup.webp', './assets/school-career/map-c/principal-press-visit.webp', './assets/school-career/map-c/principal-teacher-vacancy.webp', './assets/school-career/map-c/printer-jam.webp', './assets/school-career/map-c/proposal-rejected.webp', './assets/school-career/map-c/rain-recess.webp', './assets/school-career/map-c/teacher-grading-correction.webp', './assets/school-career/map-c/teacher-word-relay.webp', './assets/school-career/map-c/transfer-breakfast.webp', './assets/school-career/map-c/typhoon-a-closed.webp', './assets/school-career/map-c/typhoon-a-open.webp', './assets/school-career/map-c/typhoon-b-closed.webp', './assets/school-career/map-c/typhoon-b-open.webp', './assets/school-career/map-c/typhoon-c-closed.webp', './assets/school-career/map-c/typhoon-c-open.webp', './assets/school-career/map-c/typhoon-notice.webp', './assets/school-career/map-c/venue-closure.webp', './assets/school-career/map-c/weekend-grading.webp');

ASSETS.push('./assets/hobbies/events/tasting-invite-approved.webp');

ASSETS.push('./insurance-approved.js?v=20261218-premium-reviewed1');
ASSETS.push(...['401k-withdrawal','401k-receipt','ira-withdrawal','ira-receipt','bill-insurance','auto-quote']
 .map(file=>'./assets/finance/reviewed-20261214/'+file+'.webp'));

ASSETS.push('./stock-pages.js?v=20261218-stock-add-reviewed1','./assets/finance/stock-buy-20261209/nova-reduce-reviewed.webp');
ASSETS.push('./assets/finance/stock-buy-20261209/nova-reduce-receipt-reviewed.webp');
ASSETS.push('./assets/finance/stock-buy-20261209/nova-sell-all-reviewed.webp');
ASSETS.push('./assets/finance/stock-buy-20261209/nova-sell-all-receipt-reviewed.webp');
ASSETS.push('./assets/finance/auto-invest-20261209/nova-reviewed.webp');
ASSETS.push('./investment-receipts.js?v=20261218-stock-unified1','./assets/finance/fund-approved/blend-buy-receipt-reviewed.webp');
ASSETS.push('./assets/finance/fund-approved/blend-all-receipt-reviewed.webp');
ASSETS.push('./assets/etf/us500-sell-lots-reviewed.webp');
ASSETS.push('./assets/town/payday/allocation.webp','./assets/town/payday/auto-invest.webp');
ASSETS.push(...["./nurse-skills.css?v=nurse-reviewed-cards1", "./nurse-skills.js?v=nurse-reviewed-cards1", "./nurse-ui.css?v=nurse-next-month1", "./nurse-ui.js?v=career-book-674ccd0", "./assets/career/hospital/nurse/coordination.png", "./assets/career/hospital/nurse/degree.png", "./assets/career/hospital/nurse/doctorate-done.png", "./assets/career/hospital/nurse/doctorate.png", "./assets/career/hospital/nurse/handoff.png", "./assets/career/hospital/nurse/leadership.png", "./assets/career/hospital/nurse/master-done.png", "./assets/career/hospital/nurse/master.png", "./assets/career/hospital/nurse/observation.png", "./assets/career/hospital/nurse/profile.png", "./assets/career/hospital/nurse/progress.png", "./assets/career/hospital/nurse/rest.png", "./assets/career/hospital/nurse/skills.png", "./assets/career/hospital/nurse/study.png"]);
ASSETS.push(...['apartment-coffee','breakfast-pickup','flower-stand','photo','editing','rental','bakery-bulk','dog-walk','swap-market'].map(id=>'./assets/small-opportunities/resume/'+id+'.webp'));
ASSETS.push("./assets/shift-map-20261208/training-confirmed.png");
ASSETS.push("./assets/shift-map-20261208/schedule-confirmed.png", "./assets/shift-map-20261208/schedule-success-confirmed.png", "./assets/shift-map-20261208/schedule-failure-confirmed.png", "./assets/shift-map-20261208/complaint-confirmed.png", "./assets/shift-map-20261208/complaint-success-confirmed.png", "./assets/shift-map-20261208/complaint-failure-confirmed.png", "./assets/shift-map-20261208/acting-confirmed.png", "./assets/shift-map-20261208/acting-success-confirmed.png", "./assets/shift-map-20261208/acting-failure-confirmed.png", "./assets/shift-map-20261208/praise-confirmed.png");
ASSETS.push("./assets/pets/insurance-held-approved/dog.webp","./assets/pets/insurance-held-approved/cat.webp","./assets/pets/insurance-held-approved/tortoise.webp","./assets/pets/insurance-held-approved/chameleon.webp","./assets/pets/insurance-held-approved/gecko.webp","./assets/pets/insurance-held-approved/spider.webp","./assets/pets/insurance-held-approved/crocodile.webp");
ASSETS.push("./assets/manager-map-20261208/departure-confirmed.png", "./assets/manager-map-20261208/equipment-confirmed.png", "./assets/manager-map-20261208/decline-confirmed.png", "./assets/manager-map-20261208/decline-a-success-confirmed.png", "./assets/manager-map-20261208/decline-a-failure-confirmed.png", "./assets/manager-map-20261208/decline-b-success-confirmed.png", "./assets/manager-map-20261208/decline-b-failure-confirmed.png", "./assets/manager-map-20261208/decline-c-followup-confirmed.png", "./assets/manager-map-20261208/research-confirmed.png", "./assets/manager-map-20261208/research-a-success-confirmed.png", "./assets/manager-map-20261208/research-a-failure-confirmed.png", "./assets/manager-map-20261208/research-b-success-confirmed.png", "./assets/manager-map-20261208/research-b-failure-confirmed.png", "./assets/manager-map-20261208/excellent-confirmed.png");
ASSETS.push("./assets/confirmed-20261128/partner-beans-full.png", "./assets/confirmed-20261128/partner-reserve-full.png");
ASSETS.push("./assets/confirmed-20261128/partner-machine-full.png", "./assets/confirmed-20261128/partner-order-full.png", "./assets/confirmed-20261128/partner-bakery-full.png", "./assets/confirmed-20261128/partner-bakery-result-full.png");
ASSETS.push("./assets/small-opportunities/reviewed/fast-track-welcome.webp");

ASSETS.push("./assets/small-opportunities/reviewed/fast-track-holdings.webp","./assets/fast-track/parking-quote-approved.webp");

ASSETS.push("./assets/fast-track/parking-receipt-approved.webp?v=20261217-parking-matched-receipt1");

ASSETS.push("./assets/fast-track/double-shops-quote-approved.webp","./assets/fast-track/double-shops-receipt-approved.webp");

ASSETS.push("./assets/fast-track/charging-quote-approved.webp");

ASSETS.push("./assets/fast-track/charging-receipt-approved.webp");

ASSETS.push("./assets/fast-track/laundry-quote-approved.webp");

ASSETS.push("./assets/fast-track/laundry-receipt-approved.webp");

ASSETS.push("./assets/fast-track/storage-quote-approved.webp");

ASSETS.push("./assets/fast-track/storage-receipt-approved.webp");
ASSETS.push("./assets/fast-track/clinic-quote-approved.webp","./assets/fast-track/clinic-loan-approved.webp");
ASSETS.push("./assets/fast-track/clinic-receipt-approved.webp");
ASSETS.push("./assets/fast-track/solar-quote-approved.webp","./assets/fast-track/solar-loan-approved.webp");
ASSETS.push("./assets/fast-track/solar-receipt-approved.webp");
ASSETS.push("./assets/fast-track/kitchen-quote-approved.webp","./assets/fast-track/kitchen-loan-approved.webp");
ASSETS.push("./assets/fast-track/kitchen-receipt-approved.webp");
ASSETS.push("./assets/fast-track/cold-chain-quote-approved.webp","./assets/fast-track/cold-chain-loan-approved.webp");
ASSETS.push("./assets/fast-track/cold-chain-receipt-approved.webp");
ASSETS.push("./assets/fast-track/cooling-quote-approved.webp","./assets/fast-track/cooling-loan-approved.webp");
ASSETS.push("./assets/fast-track/cooling-receipt-approved.webp");
ASSETS.push("./assets/fast-track/rehab-quote-approved.webp","./assets/fast-track/rehab-loan-approved.webp");
ASSETS.push("./assets/fast-track/rehab-receipt-approved.webp");
ASSETS.push("./assets/fast-track/equipment-financing-quote-approved.webp","./assets/fast-track/equipment-financing-loan-approved.webp","./assets/fast-track/equipment-financing-receipt-approved.webp");
ASSETS.push("./assets/fast-track/apartments-quote-approved.webp","./assets/fast-track/apartments-loan-approved.webp");
ASSETS.push("./assets/fast-track/apartments-receipt-approved.webp");
ASSETS.push("./assets/fast-track/shops-quote-approved.webp","./assets/fast-track/shops-loan-approved.webp");
ASSETS.push("./assets/fast-track/shops-success-approved.webp","./assets/fast-track/shops-failure-approved.webp");
ASSETS.push("./assets/fast-track/logistics-quote-approved.webp","./assets/fast-track/logistics-loan-approved.webp","./assets/fast-track/logistics-receipt-approved.webp");
ASSETS.push(
 "./assets/school-career/map-c/administration.webp",
 "./assets/school-career/map-c/broadcast-happy.webp",
 "./assets/school-career/map-c/broadcast-mic.webp",
 "./assets/school-career/map-c/communication.webp",
 "./assets/school-career/map-c/instruction.webp",
 "./assets/school-career/map-c/principal-campus-budget-canteen-scheduled.webp",
 "./assets/school-career/map-c/principal-campus-budget-track-scheduled.webp",
 "./assets/school-career/map-c/school-holiday.webp"
);
ASSETS.push('./assets/hobbies/yoga/yoga-doctor.webp','./assets/hobby-cards-confirmed/baking-doctor.webp','./assets/hobby-cards-confirmed/drawing-doctor.webp','./assets/hobby-cards-confirmed/fitness-doctor.webp','./assets/hobby-cards-confirmed/gardening-doctor.webp','./assets/hobby-cards-confirmed/personalReading-doctor.webp','./assets/hobby-cards-confirmed/photography-doctor.webp','./assets/hobby-cards-confirmed/tasting-doctor.webp','./assets/hobbies/cooking/doctor-mastered.webp');
ASSETS.push('./relationship-life-ui.js?v=pt-mha-map13','./nurse-mentor.css?v=1',
 ...['1','2','3','4','bond'].map(key=>'./assets/career/hospital/nurse/mentor-cards/'+key+'.webp'));
ASSETS.push('./assets/career/hospital/nurse/coordination-compact.webp','./assets/career/hospital/nurse/handoff-compact.webp','./assets/career/hospital/nurse/observation-compact.webp','./assets/hobbies/cooking/nurse-mastered.webp','./assets/hobbies/yoga/yoga-nurse.webp','./assets/hobby-cards-confirmed/baking-nurse.webp','./assets/hobby-cards-confirmed/drawing-nurse.webp','./assets/hobby-cards-confirmed/fitness-nurse.webp','./assets/hobby-cards-confirmed/gardening-nurse.webp','./assets/hobby-cards-confirmed/personalReading-nurse.webp','./assets/hobby-cards-confirmed/photography-nurse.webp','./assets/hobby-cards-confirmed/tasting-nurse.webp');
ASSETS.push("./assets/relationships/school-coworkers/g/duty.webp");
ASSETS.push("./assets/relationships/school-coworkers/g/window.webp");
ASSETS.push("./assets/relationships/school-coworkers/g/basketball.webp");
ASSETS.push("./assets/relationships/school-coworkers/g/umbrella.webp");
ASSETS.push("./assets/relationships/school-coworkers/g/carpool.webp");
ASSETS.push('./relationship-life-ui.js?v=pt-mha-map13',
 ...[1,2,3,4].map(n=>'./assets/career/hospital/doctor/q-scenes/'+n+'.webp'));
ASSETS.push(...['late','method','minutes','talk','lesson'].map(key=>'./assets/relationships/school-director/g/'+key+'.webp'));
ASSETS.push('./school-map-cards.js?v=principal-soft-g2','./assets/school-career/principal/g/principal-accessible-stage.webp','./assets/school-career/principal/g/principal-campus-budget-canteen-scheduled.webp','./assets/school-career/principal/g/principal-campus-budget-canteen.webp','./assets/school-career/principal/g/principal-campus-budget-followup.webp','./assets/school-career/principal/g/principal-campus-budget-track-scheduled.webp','./assets/school-career/principal/g/principal-campus-budget-track.webp','./assets/school-career/principal/g/principal-campus-budget.webp','./assets/school-career/principal/g/principal-homework-trial.webp','./assets/school-career/principal/g/principal-press-visit-followup.webp','./assets/school-career/principal/g/principal-press-visit.webp','./assets/school-career/principal/g/principal-teacher-vacancy.webp');
ASSETS.push('./assets/career-crayon/profile-reviewed/barista.webp','./assets/career-crayon/profile-reviewed/latte.webp',
 './assets/career-crayon/profile-reviewed/sprig.webp','./assets/career/hospital/rehab-therapist/training.png');
ASSETS.push(...['visits','stories','client','training'].map(file=>'./assets/career/real-estate/manager/'+file+'.webp'));
ASSETS.push(...['snack','noodles','help','move','job'].map(file=>'./assets/career/real-estate/coworker/'+file+'.webp'));
ASSETS.push('./assets/career/real-estate/landlord-referral.webp');
ASSETS.push('./assets/career/real-estate/client-practice.webp','./assets/career/real-estate/deal-practice.webp','./assets/career/real-estate/market-practice.webp','./assets/career/real-estate/negotiation-practice.webp','./assets/career/real-estate/team-practice.webp','./assets/career/real-estate/store-practice.webp');
ASSETS.push('./town.js?v=town-resume-expired1','./town-stepping-stones.css?v=town-fast-controls1','./assets/career/town-stepping-stones/fast-signpost.webp');
ASSETS.push('./assets/career/restaurant/nail-art.webp','./assets/career/restaurant/nail-art-0.webp',
 ...Array.from({length:6},(_,i)=>'./assets/hobby-cards-confirmed/nailArt-'+i+'.webp'));
ASSETS.push('./estate-promotion.js?v=estate-release1','./estate-energy.js?v=estate-release1','./estate-bargain.js?v=estate-senior1','./estate-chances.js?v=estate-release1','./estate-listings.js?v=estate-senior1','./estate-leads.js?v=estate-senior1','./assets/career/real-estate/transfer.webp','./assets/career/real-estate/broker-work.webp','./assets/career/real-estate/listings.webp','./assets/career/real-estate/customers.webp','./assets/career/real-estate/viewings.webp','./assets/career/real-estate/tour.webp');
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(Array.from(new Set(ASSETS.map(path=>new URL(path,self.location.href).href))))))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('wealth-life-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r}).catch(async()=>{const r=await caches.match(e.request);if(r)return r;if(e.request.mode==='navigate')return caches.match('./index.html');return Response.error()}))});






ASSETS.push(...["./town-stepping-stones.css?v=20261215-map-money1", "./assets/career/town-stepping-stones/barista.webp", "./assets/career/town-stepping-stones/board.webp", "./assets/career/town-stepping-stones/die-1.webp", "./assets/career/town-stepping-stones/die-2.webp", "./assets/career/town-stepping-stones/die-3.webp", "./assets/career/town-stepping-stones/die-4.webp", "./assets/career/town-stepping-stones/die-5.webp", "./assets/career/town-stepping-stones/die-6.webp"]);

ASSETS.push(...['desk','cash','coins','house'].map(name=>'./assets/finance/bill-'+name+'.webp'));

ASSETS.push("./assets/career-learning-20261115/income-crayon.webp");

ASSETS.push("./assets/career-crayon/study-story.webp");

ASSETS.push("./assets/career-events-20261116/barista-busy-crayon.webp");

ASSETS.push("./assets/finance/asset-growth-crayon.webp");

ASSETS.push("./assets/map-life/books-crayon-card.webp");

ASSETS.push('./assets/finance/town-payday.webp');

ASSETS.push(...['banner','latte','pour','management'].map(name=>'./assets/career-learning-20261115/skills-crayon-'+name+'.webp'));

ASSETS.push('./assets/relationships/contact-window-crayon.webp');

ASSETS.push('./assets/home-insurance/plan-crayon.webp');

ASSETS.push('./assets/finance/cd-confirm-crayon.webp');

ASSETS.push('./assets/pets/care-confirm-corgi.webp');

ASSETS.push('./assets/pets/clean-care-portrait.webp','./assets/pets/clean-care-self.webp','./assets/pets/clean-care-pro.webp','./assets/pets/clean-care-coupon.webp');

ASSETS.push('./assets/home-insurance/premium-compact.webp');

ASSETS.push('./assets/education/progress-crayon.webp');

ASSETS.push('./assets/pages/shared-reservation-crayon.webp');

ASSETS.push('./assets/career-learning-20261115/education-crayon-banner.webp','./assets/career-learning-20261115/education-crayon-aa.webp','./assets/career-learning-20261115/education-crayon-bachelor.webp');

ASSETS.push('./cloud-saves.js?v=20261124-save-rename1','./cloud-saves.css?v=20261124-journal1');

ASSETS.push('./assets/home/private-save-journal.webp');

ASSETS.push('./event-card-style.css?v=1');

ASSETS.push('./assets/relationships/cards/regular-oat-meet.webp','./assets/relationships/cards/regular-oat-taste.webp','./assets/relationships/cards/regular-americano-meet.webp','./assets/relationships/cards/regular-americano-peach.webp','./assets/relationships/cards/regular-americano-bread.webp');

ASSETS.push('./assets/relationships/avatars/regular-oat.webp','./assets/relationships/avatars/regular-americano.webp');

ASSETS.push('./assets/family/breakfast-20261124.webp','./assets/family/dumplings-20261125-clean-label.webp','./assets/family/supplies-20261125-outdoor.webp');

ASSETS.push('./assets/family/parents-return-20261125.webp','./assets/family/harvest-season-20261125.webp','./assets/family/moving-day-20261125.webp','./assets/family/parents-anniversary-20261125.webp','./assets/family/after-dinner-walk-20261125.webp');

ASSETS.push('./assets/finance/home-crayon.webp');

ASSETS.push('./assets/finance/bills-crayon.webp','./assets/finance/assets-crayon.webp');

ASSETS.push('./assets/finance/savings-approved.webp','./assets/finance/debt-approved.webp','./assets/finance/insurance-approved.webp');

ASSETS.push('./insurance-approved.css?v=20261213-medical-warm1','./insurance-approved.js?v=20261218-premium-reviewed1','./assets/insurance-approved/auto.webp','./assets/insurance-approved/claim.webp','./assets/insurance-approved/enroll.webp','./assets/insurance-approved/home.webp','./assets/insurance-approved/medical.webp','./assets/insurance-approved/pet.webp','./assets/insurance-approved/premium.webp','./assets/insurance-approved/stop.webp');

ASSETS.push('./bank-approved.css?v=20261215-loan-early1','./bank-approved.js?v=20261215-loan-early1','./assets/bank-loans/form-approved.webp','./assets/bank-loans/receipt-approved.webp?v=20261213-receipt-chart1','./assets/bank-loans/repayment-20261209.png');

ASSETS.push(...Array.from({length:6},(_,i)=>'./assets/career/town-stepping-stones/crystal-die-'+(i+1)+'.webp'));

ASSETS.push('./assets/career-crayon/profile-footer.webp','./assets/career-crayon/profile-growth.webp','./assets/career-crayon/profile-header.webp','./assets/career-crayon/profile-latte.webp','./assets/career-crayon/profile-management.webp','./assets/career-crayon/profile-pour.webp','./assets/career-crayon/profile-service.webp','./assets/career-crayon/profile-work.webp');

ASSETS.push('./assets/relationships/redraw/regular-americano-ride.webp');
ASSETS.push('./assets/relationships/redraw/regular-oat-greeting.webp', './assets/relationships/redraw/regular-oat-recipe.webp', './assets/relationships/redraw/regular-americano-oranges.webp', './assets/relationships/redraw/regular-americano-market.webp');

ASSETS.push("./assets/confirmed-20261128/pet-dog-profile.webp","./assets/confirmed-20261128/pet-dog-adoption.webp");

ASSETS.push(...["./finance-pages.js?v=bill-flow1", "./finance-pages.css?v=20261218-auto-invest-summary1", "./map-life.js?v=20261217-life-books-approved1", "./map-life.css?v=20261217-life-no-outer-art1", "./assets/confirmed-20261128/finance-savings.webp", "./assets/confirmed-20261128/effect-happiness.webp", "./assets/confirmed-20261128/effect-treatment.webp", "./assets/confirmed-20261128/finance-ledger-character.webp", "./assets/confirmed-20261128/effect-cash.webp", "./assets/confirmed-20261128/effect-energy.webp", "./assets/confirmed-20261128/effect-stress.webp", "./assets/confirmed-20261128/effect-hours.webp", "./assets/confirmed-20261128/effect-intimacy.webp", "./assets/confirmed-20261128/finance-assets-character.webp"]);

ASSETS.push(...["./painted-pages.js?v=estate-release1", "./painted-pages.css?v=housing-art-restore1", "./career-learning.css?v=server-shifts1", "./assets/confirmed-20261128/life-overview.webp", "./assets/confirmed-20261128/rest-extra.webp", "./assets/confirmed-20261128/barista-career-page.webp", "./assets/confirmed-20261128/housing-apartment-detail.webp"]);

ASSETS.push(...["./family-home.css?v=20261202-shared-batch1", "./event-card-style.css?v=20261128-confirmed-art5", "./town-stepping-stones.css?v=20261215-map-money1", "./town.js?v=fast-career-pawn1", "./family-home.js?v=server-shifts1", "./save-slots.js?v=20261128-confirmed-art5", "./finance-pages.css?v=20261218-auto-invest-summary1", "./finance-pages.js?v=bill-flow1", "./bond-pages.css?v=20261218-bond-floating1", "./stock-pages.css?v=20261218-fund-followup1", "./fund-pages.css?v=20261218-fund-receipts1", "./assets/confirmed-20261128/bond-banner.webp", "./assets/confirmed-20261128/cd-banner.webp", "./assets/confirmed-20261128/delete-emblem.webp", "./assets/confirmed-20261128/emergency-banner.webp", "./assets/confirmed-20261128/etf-banner.webp", "./assets/confirmed-20261128/fund-banner.webp", "./assets/confirmed-20261128/gold-banner.webp", "./assets/confirmed-20261128/housing-draw-texture.webp", "./assets/confirmed-20261128/rental-economy.webp", "./assets/confirmed-20261128/retirement-banner.webp", "./assets/confirmed-20261128/retry-emblem.webp", "./assets/confirmed-20261128/stock-banner.webp", "./assets/confirmed-20261128/town-board-no-pawn.webp", "./assets/confirmed-20261128/town-control-art.webp", "./assets/confirmed-20261128/town-return-house.webp", "./assets/confirmed-20261128/town-title.webp?v=20261208-town-title1"]);

ASSETS.push(...["./town-market.js?v=map-income-v5", "./town-projects.js?v=map-income-v5", "./event-card-style.css?v=settlement-painted1", "./assets/confirmed-20261128/corner-shop-buyer.webp", "./assets/confirmed-20261128/corner-shop-purchase.webp", "./assets/confirmed-20261128/flower-equity-buyer.webp", "./assets/confirmed-20261128/flower-equity-purchase.webp", "./assets/confirmed-20261128/flower-holiday-failure.webp", "./assets/confirmed-20261128/flower-holiday-order.webp", "./assets/confirmed-20261128/flower-holiday-success.webp", "./assets/confirmed-20261128/river-fund-buyer.webp", "./assets/confirmed-20261128/river-fund-purchase.webp", "./assets/confirmed-20261128/river-home-buyer.webp", "./assets/confirmed-20261128/river-home-purchase.webp", "./assets/confirmed-20261128/river-stock-buyer.webp", "./assets/confirmed-20261128/river-stock-purchase.webp", "./assets/confirmed-20261128/school-flat-buyer.webp", "./assets/confirmed-20261128/school-flat-early-exit.webp", "./assets/confirmed-20261128/station-shop-application.webp", "./assets/confirmed-20261128/station-shop-buyer.webp", "./assets/confirmed-20261128/station-shop-purchase.webp", "./assets/confirmed-20261128/station-shop-renewal.webp", "./assets/confirmed-20261128/station-shop-renovation.webp", "./assets/confirmed-20261128/steady-fund-buyer.webp", "./assets/confirmed-20261128/steady-fund-purchase.webp", "./assets/confirmed-20261128/town-project-advertising.webp", "./assets/confirmed-20261128/town-project-auction.webp", "./assets/confirmed-20261128/town-project-chamber.webp", "./assets/confirmed-20261128/town-project-charging.webp", "./assets/confirmed-20261128/town-project-postoffice.webp", "./assets/confirmed-20261128/town-project-truck.webp", "./assets/confirmed-20261128/town-project-vending.webp", "./assets/confirmed-20261128/valley-stock-purchase.webp"]);

ASSETS.push('./assets/shared/internet-20261202.webp','./assets/shared/window-fireworks-20261202.webp','./assets/shared/broken-cup-20261202.webp');
ASSETS.push('./assets/shared/entry-light-20261202.webp', './assets/shared/old-sofa-20261202.webp', './assets/shared/mock-interview-20261202.webp', './assets/shared/next-building-parcel-20261202.webp', './assets/shared/roommate-birthday-20261202.webp');

ASSETS.push(...["./assets/school-career/vice-principal/lunch-venue.webp", "./assets/school-career/vice-principal/typhoon-notice.webp", "./assets/school-career/vice-principal/computer-lab.webp", "./assets/school-career/vice-principal/lunchtime-library.webp", "./assets/school-career/vice-principal/proposal-rejected.webp", "./assets/school-career/vice-principal/typhoon-a-closed.webp", "./assets/school-career/vice-principal/typhoon-a-open.webp", "./assets/school-career/vice-principal/typhoon-b-closed.webp", "./assets/school-career/vice-principal/typhoon-b-open.webp", "./assets/school-career/vice-principal/typhoon-c-closed.webp", "./assets/school-career/vice-principal/typhoon-c-open.webp"]);

ASSETS.push('./assets/apartment/family-tour-20261205.webp', './assets/apartment/hot-water-20261205.webp', './assets/apartment/street-view-20261205.webp', './assets/apartment/swap-shelf-20261205.webp', './assets/apartment/elevator-service-20261205.webp');

ASSETS.push(...["./assets/school-career/principal/story-radio.webp","./assets/school-career/principal/construction-exam.webp","./assets/school-career/principal/teacher-vacancy.webp","./assets/school-career/principal/campus-budget.webp","./assets/school-career/principal/homework-feedback.webp"]);

ASSETS.push('./assets/career-events-20261116/barista-staff-reviewed-20261206.webp');

ASSETS.push('./assets/pets/adoption-c/heart.webp','./assets/pets/adoption-c/bowl.webp');

ASSETS.push(
 './assets/promotion-crayon/beans.webp',
 './assets/promotion-crayon/checklist.webp',
 './assets/promotion-crayon/clock.webp',
 './assets/promotion-crayon/latte.webp',
 './assets/promotion-crayon/manager-scene.webp',
 './assets/promotion-crayon/partner-scene.webp',
 './assets/promotion-crayon/pour-over.webp',
 './assets/promotion-crayon/service.webp',
 './assets/promotion-crayon/shiftLead-scene.webp'
);

ASSETS.push(...['dog','cat','crocodile','gecko','spider','tortoise','chameleon'].map(id=>'./assets/pets/insurance-review/'+id+'.webp'));

ASSETS.push(...['cash','time','energy','stress','happiness','relation'].map(id=>'./assets/pets/event-icons/'+id+'.webp'));

ASSETS.push(...['companion','unwell','social','surprise','accident'].flatMap(kind=>['corgi-events','silver-events','redrawn-events/crocodile','redrawn-events/gecko','redrawn-events/spider','redrawn-events/tortoise','redrawn-events/chameleon'].map(folder=>'./assets/pets/'+folder+'/'+kind+'.webp')));

ASSETS.push(
 './assets/family/approved-20261207/lamplight.webp',
 './assets/family/approved-20261207/dinner.webp',
 './assets/family/approved-20261207/memories.webp',
 './assets/family/approved-20261207/love.webp',
 './assets/family/approved-20261207/disagreement.webp',
 './assets/family/approved-20261207/fridge.webp',
 './assets/family/approved-20261207/care.webp',
 './assets/family/approved-20261207/movie.webp',
 './assets/family/approved-20261207/portrait.webp',
 './assets/family/approved-20261207/teacher.webp',
 './assets/family/approved-20261207/flowers.webp',
 './assets/family/approved-20261207/breakfast.webp',
 './assets/family/approved-20261207/dumplings.webp',
 './assets/family/approved-20261207/supplies.webp',
 './assets/family/approved-20261207/family-tasting.webp',
 './assets/family/approved-20261207/balcony-tomato.webp',
 './assets/family/approved-20261207/after-dinner-walk.webp',
 './assets/family/approved-20261207/family-moving-day.webp'
);

ASSETS.push(...["./career-learning-integration.js?v=20261213-teacher-rules2", "./relationship-life-cards.js?v=pt-mha-map13", "./relationship-life-ui.js?v=pt-mha-map13", "./relationship-pages.css?v=pt-mha-map13", "./teacher-card-data.js?v=pt-mha-map13", "./assets/relationships/teacher-icons/energy.svg", "./assets/relationships/teacher-icons/happiness.svg", "./assets/relationships/teacher-icons/header.svg", "./assets/relationships/teacher-icons/hours.svg", "./assets/relationships/teacher-icons/intimacy.svg", "./assets/relationships/teacher-icons/stress.svg", "./assets/relationships/teacher-scenes/teacher-01-after-class-question.webp", "./assets/relationships/teacher-scenes/teacher-02-assignment-encouragement.webp", "./assets/relationships/teacher-scenes/teacher-03-revise-assignment.webp", "./assets/relationships/teacher-scenes/teacher-04-campus-lecture.webp", "./assets/relationships/teacher-scenes/teacher-05-manager-introduction.webp"]);

ASSETS.push(...["./assets/studio/studio-label-20261207/morning.png", "./assets/studio/studio-label-20261207/cook.png", "./assets/studio/studio-label-20261207/corner.png", "./assets/studio/studio-label-20261207/cinema.png", "./assets/studio/studio-label-20261207/tea.png", "./assets/studio/studio-label-20261207/gaming.png", "./assets/studio/studio-label-20261207/keepsake.png", "./assets/studio/studio-label-20261207/rain.png", "./assets/studio/studio-label-20261207/fridge.png", "./assets/studio/studio-label-20261207/keys.png", "./assets/studio/studio-label-20261207/call.png", "./assets/studio/studio-label-20261207/noise.png"]);

ASSETS.push("./assets/studio/studio-label-20261207/desk.png");

ASSETS.push('./career-event-pages.css?v=20261216-partner-confirmed-set1', './career-event-pages.js?v=20261216-partner-confirmed-set1',
 './assets/shift-map-20261208/acting-scene.webp',
 './assets/shift-map-20261208/blue.webp',
 './assets/shift-map-20261208/coin.webp',
 './assets/shift-map-20261208/complaint-scene.webp',
 './assets/shift-map-20261208/edge.webp',
 './assets/shift-map-20261208/energy.webp',
 './assets/shift-map-20261208/green.webp',
 './assets/shift-map-20261208/happy.webp',
 './assets/shift-map-20261208/management.webp',
 './assets/shift-map-20261208/paper.webp',
 './assets/shift-map-20261208/praise-scene.webp',
 './assets/shift-map-20261208/rounded-hand.ttf',
 './assets/shift-map-20261208/schedule-scene.webp',
 './assets/shift-map-20261208/service.webp',
 './assets/shift-map-20261208/sprout.webp',
 './assets/shift-map-20261208/stress.webp',
 './assets/shift-map-20261208/time.webp',
 './assets/shift-map-20261208/tips.webp',
 './assets/shift-map-20261208/trust.webp'
);

ASSETS.push(
 './assets/partner-map-20261208/badge-b.webp',
 './assets/partner-map-20261208/badge-c.webp',
 './assets/partner-map-20261208/bakery-icon-0.webp',
 './assets/partner-map-20261208/bakery-icon-1.webp',
 './assets/partner-map-20261208/bakery-icon-2.webp',
 './assets/partner-map-20261208/beans-icon-0.webp',
 './assets/partner-map-20261208/beans-icon-1.webp',
 './assets/partner-map-20261208/machine-icon-0.webp',
 './assets/partner-map-20261208/machine-icon-1.webp',
 './assets/partner-map-20261208/paper-b.webp',
 './assets/partner-map-20261208/paper-c.webp',
 './assets/partner-map-20261208/reserve-icon-0.webp',
 './assets/partner-map-20261208/reserve-icon-1.webp',
 './assets/partner-map-20261208/reserve-paper-grain.webp'
);

ASSETS.push(...["./career-event-pages.js?v=20261216-partner-confirmed-set1", "./career-event-pages.css?v=20261216-partner-confirmed-set1", "./assets/manager-map-20261208/decline.webp", "./assets/manager-map-20261208/departure.webp", "./assets/manager-map-20261208/equipment.webp", "./assets/manager-map-20261208/excellent.webp", "./assets/manager-map-20261208/research.webp"]);

ASSETS.push(...["./map-life.js?v=20261217-life-books-approved1", "./map-life.css?v=20261217-life-no-outer-art1", "./assets/map-life-daily-20261208/cake.webp", "./assets/map-life-daily-20261208/coffee.webp", "./assets/map-life-daily-20261208/community.webp", "./assets/map-life-daily-20261208/icons/book.png", "./assets/map-life-daily-20261208/icons/bus.png", "./assets/map-life-daily-20261208/icons/cake.png", "./assets/map-life-daily-20261208/icons/coffee-pair.png", "./assets/map-life-daily-20261208/icons/envelope.png", "./assets/map-life-daily-20261208/icons/gloves.png", "./assets/map-life-daily-20261208/icons/home.png", "./assets/map-life-daily-20261208/icons/medical.png", "./assets/map-life-daily-20261208/icons/new-phone.png", "./assets/map-life-daily-20261208/icons/notify.png", "./assets/map-life-daily-20261208/icons/old-phone.png", "./assets/map-life-daily-20261208/icons/repair.png", "./assets/map-life-daily-20261208/icons/screen.png", "./assets/map-life-daily-20261208/icons/shoes.png", "./assets/map-life-daily-20261208/icons/skip.png", "./assets/map-life-daily-20261208/icons/taxi.png", "./assets/map-life-daily-20261208/icons/tea.png", "./assets/map-life-daily-20261208/icons/wait.png", "./assets/map-life-daily-20261208/icons/walk.png", "./assets/map-life-daily-20261208/icons/wave.png", "./assets/map-life-daily-20261208/late.webp", "./assets/map-life-daily-20261208/movie.webp", "./assets/map-life-daily-20261208/paving.webp", "./assets/map-life-daily-20261208/phone.webp", "./assets/map-life-daily-20261208/stoodUp.webp", "./assets/map-life-daily-20261208/tooth.webp"]);

ASSETS.push('./assets/career-crayon/job-opportunities.webp');

ASSETS.push('./assets/career/town-stepping-stones/career-briefcase.webp');

ASSETS.push(...['busy','departure','staff','cut','cut-followup'].map(id=>'./assets/barista-painted/'+id+'.webp'));

ASSETS.push('./assets/finance/fund-auto-invest/blend.webp','./assets/finance/fund-auto-invest/treasury.webp','./assets/finance/fund-auto-invest/income.webp');
ASSETS.push(...['gold','stock','fund'].map(kind=>'./assets/finance/auto-invest-20261209/'+kind+'.png'));

ASSETS.push('./assets/finance/fund-approved/leaf.webp');

ASSETS.push('./assets/bank-loans/restructure-list-20261209.png','./assets/bank-loans/restructure-preview-20261209.png');

ASSETS.push('./assets/confirmed-20261209/town-payday.png');
ASSETS.push('./assets/relationships/teacher-scenes/warm/teacher-01-after-class-question.webp','./assets/relationships/teacher-scenes/warm/teacher-02-assignment-encouragement.webp','./assets/relationships/teacher-scenes/warm/teacher-03-revise-assignment.webp','./assets/relationships/teacher-scenes/warm/teacher-04-campus-lecture.webp','./assets/relationships/teacher-scenes/warm/teacher-05-manager-introduction.webp');

ASSETS.push(...["./assets/school-career/review-20261211/bean-sprouts.webp", "./assets/school-career/review-20261211/campus-open-day.webp", "./assets/school-career/review-20261211/exchange-bus.webp", "./assets/school-career/review-20261211/grading-standard.webp", "./assets/school-career/review-20261211/group-discussion.webp", "./assets/school-career/review-20261211/handmade-card.webp", "./assets/school-career/review-20261211/life-overview.webp", "./assets/school-career/review-20261211/makeup-test.webp", "./assets/school-career/review-20261211/parent-ranking.webp", "./assets/school-career/review-20261211/printer-jam.webp", "./assets/school-career/review-20261211/rain-recess.webp", "./assets/school-career/review-20261211/teacher-grading-correction.webp", "./assets/school-career/review-20261211/teacher-word-relay.webp", "./assets/school-career/review-20261211/transfer-breakfast.webp", "./assets/school-career/review-20261211/weekend-grading.webp"]);

ASSETS.push(...["./assets/school-career/mentor/school-hired.webp", "./assets/school-career/mentor/school-recommendation.webp", "./assets/school-career/mentor/teacher-01-after-class-question.webp", "./assets/school-career/mentor/teacher-02-assignment-encouragement.webp", "./assets/school-career/mentor/teacher-03-revise-assignment.webp", "./assets/school-career/mentor/teacher-04-campus-lecture.webp", "./assets/school-career/study-certificate-doctorate.webp", "./assets/school-career/study-certificate-master.webp", "./assets/school-career/study-enroll-doctorate.webp", "./assets/school-career/study-enroll-master.webp", "./assets/school-career/study-menu.webp", "./assets/school-career/study-progress-doctorate.webp", "./assets/school-career/study-progress-master.webp"]);

ASSETS.push(...["./assets/school-career/skills-detail-administration.webp", "./assets/school-career/skills-detail-communication.webp", "./assets/school-career/skills-detail-instruction.webp", "./assets/school-career/skills-list.webp", "./assets/school-career/skills-thumb-administration.webp", "./assets/school-career/skills-thumb-communication.webp", "./assets/school-career/skills-thumb-instruction.webp"]);

ASSETS.push(...["./assets/hobbies/events/reviewed/garden-cutting.webp", "./assets/hobbies/events/reviewed/garden-pots.webp", "./assets/hobbies/events/reviewed/garden-seeds.webp", "./assets/hobbies/events/reviewed/garden-strawberries.webp", "./assets/hobbies/events/reviewed/garden-water.webp", "./assets/hobbies/events/reviewed/icon-cash.webp", "./assets/hobbies/events/reviewed/icon-energy.webp", "./assets/hobbies/events/reviewed/icon-garden-xp.webp", "./assets/hobbies/events/reviewed/icon-happiness.webp", "./assets/hobbies/events/reviewed/icon-intimacy.webp", "./assets/hobbies/events/reviewed/icon-reading-xp.webp", "./assets/hobbies/events/reviewed/icon-time.webp", "./assets/hobbies/events/reviewed/reading-audiobook.webp", "./assets/hobbies/events/reviewed/reading-bookshop-found.webp", "./assets/hobbies/events/reviewed/reading-bookshop-missed.webp", "./assets/hobbies/events/reviewed/reading-bookshop.webp", "./assets/hobbies/events/reviewed/reading-film.webp", "./assets/hobbies/events/reviewed/reading-restock.webp", "./assets/hobbies/events/reviewed/reading-spoiler.webp", "./assets/hobbies/events/reviewed/reading-thought.webp"]);

ASSETS.push('./medical-card-art.js?v=1','./medical-card-art.css?v=2',
 './assets/medical-cards/basic-preview.webp','./assets/medical-cards/basic-success.webp','./assets/medical-cards/full-preview.webp','./assets/medical-cards/full-success.webp','./assets/medical-cards/picker-back.webp','./assets/medical-cards/picker.webp');

ASSETS.push('./pet-pages.js?v=pet-coupon-confirm-all1','./pet-policy-original.css?v=20261216-paid-insurance-art1');

ASSETS.push('./assets/relationships/cards/manager-bonus-archived.webp','./assets/relationships/cards/manager-care-archived.webp','./assets/relationships/cards/manager-experience-archived.webp','./assets/relationships/cards/manager-extra-shifts-archived.webp','./assets/relationships/cards/manager-pickup-archived.webp','./assets/relationships/cards/manager-tasting-archived.webp');

ASSETS.push('./forced-return.css?v=20261215-forced-return-payday1','./assets/forced-return/time-redraw.webp');

ASSETS.push('./assets/forced-return/time-payday.webp');

ASSETS.push(...["./assets/relationships/school-coworkers/basketball.webp", "./assets/relationships/school-coworkers/carpool.webp", "./assets/relationships/school-coworkers/duty.webp", "./assets/relationships/school-coworkers/umbrella.webp", "./assets/relationships/school-coworkers/window.webp"]);

ASSETS.push(...["./assets/relationships/school-classmates/comedy.webp", "./assets/relationships/school-classmates/credit.webp", "./assets/relationships/school-classmates/morning.webp", "./assets/relationships/school-classmates/paper.webp", "./assets/relationships/school-classmates/seat.webp", "./assets/relationships/school-director/avatar.webp", "./assets/relationships/school-director/directory.webp", "./assets/relationships/school-director/late.webp", "./assets/relationships/school-director/lesson.webp", "./assets/relationships/school-director/method.webp", "./assets/relationships/school-director/minutes.webp", "./assets/relationships/school-director/talk.webp"]);

ASSETS.push('./assets/career/hospital/nurse/directory.png','./assets/career/hospital/nurse/contact.png','./assets/career/hospital/nurse/chat.png','./assets/career/hospital/nurse/meal.png','./assets/career/hospital/nurse/walk.png','./assets/career/hospital/nurse/visit.png');
ASSETS.push('./assets/career/hospital/nurse/chat-common.png','./assets/career/hospital/nurse/chat-disagreement.png','./assets/career/hospital/nurse/chat-encourage.png','./assets/career/hospital/nurse/chat-memories.png','./assets/career/hospital/nurse/chat-recent.png','./assets/career/hospital/nurse/chat-weekend.png','./assets/career/hospital/nurse/meal-common.png','./assets/career/hospital/nurse/meal-disagreement.png','./assets/career/hospital/nurse/meal-encourage.png','./assets/career/hospital/nurse/meal-memories.png','./assets/career/hospital/nurse/meal-recent.png','./assets/career/hospital/nurse/meal-weekend.png','./assets/career/hospital/nurse/walk-common.png','./assets/career/hospital/nurse/walk-disagreement.png','./assets/career/hospital/nurse/walk-encourage.png','./assets/career/hospital/nurse/walk-memories.png','./assets/career/hospital/nurse/walk-recent.png','./assets/career/hospital/nurse/walk-weekend.png');

ASSETS.push(...["./gold-approved.css?v=20261217-gold-receipt-quantity1", "./gold-approved.js?v=20261217-gold-receipt-quantity1", "./finance-pages.js?v=bill-flow1", "./investment-receipts.js?v=20261218-stock-unified1", "./batch.js?v=pt-mha-map13", "./assets/finance/gold-approved/buy-receipt.webp", "./assets/finance/gold-approved/overview.webp", "./assets/finance/gold-approved/position.webp", "./assets/finance/gold-approved/saved.webp", "./assets/finance/gold-approved/settings.webp"]);

ASSETS.push("./finance-pages.js?v=bill-flow1","./finance-pages.css?v=20261218-auto-invest-summary1");

ASSETS.push("./finance-pages.js?v=bill-flow1","./finance-pages.css?v=20261218-auto-invest-summary1","./assets/finance/overview-approved/bills.webp","./assets/finance/overview-approved/assets.webp");

ASSETS.push("./assets/finance/emergency-withdraw-button-approved.webp?v=outline1");

ASSETS.push("./assets/finance/emergency-compact/deposit.webp","./assets/finance/emergency-compact/withdrawal.webp");

ASSETS.push("./assets/finance/emergency-compact/ledger.webp");

ASSETS.push('./assets/school-career/teaching-review-done-0.webp','./assets/school-career/teaching-review-done-1.webp','./assets/school-career/teaching-review-done-2.webp','./assets/school-career/teaching-review-menu.webp','./assets/school-career/teaching-review-task-0.webp','./assets/school-career/teaching-review-task-1.webp','./assets/school-career/teaching-review-task-2.webp');
ASSETS.push("./assets/finance/gold-approved/buy.webp","./assets/finance/gold-approved/sell.webp","./assets/finance/gold-approved/sale-receipt.webp");

ASSETS.push("./assets/finance/gold-approved/my-gold-painted.webp","./assets/finance/gold-approved/buy-receipt.webp?v=20261217-painted-title");

ASSETS.push("./assets/finance/gold-approved/buy-receipt-live-quantity.webp");

ASSETS.push("./investment-receipts.css?v=bond-manage-legible1","./assets/finance/cd-approved/confirm-12.webp","./assets/finance/cd-approved/confirm-24.webp","./assets/finance/cd-approved/confirm-6.webp","./assets/finance/cd-approved/details-12.webp","./assets/finance/cd-approved/details-24.webp","./assets/finance/cd-approved/details-6.webp","./assets/finance/cd-approved/holdings.webp","./assets/finance/cd-approved/maturity.webp","./assets/finance/cd-approved/success-12.webp","./assets/finance/cd-approved/success-24.webp","./assets/finance/cd-approved/success-6.webp","./assets/finance/cd-approved/withdrawal.webp");

ASSETS.push("./assets/etf/us500-settings-saved.webp");

ASSETS.push("./assets/etf/ustotal-settings-saved.webp","./assets/etf/international-settings-saved.webp","./assets/etf/world-settings-saved.webp","./assets/etf/smallcap-settings-saved.webp","./assets/etf/emerging-settings-saved.webp");

ASSETS.push("./assets/finance/stock-buy-20261209/nova-banner.webp","./assets/finance/stock-buy-20261209/harbor-banner.webp","./assets/finance/stock-buy-20261209/blue-banner.webp","./assets/finance/stock-buy-20261209/orbit-banner.webp","./assets/finance/stock-buy-20261209/care-banner.webp");

ASSETS.push("./assets/finance/stock-buy-20261209/nova-reduce-banner.webp","./assets/finance/stock-buy-20261209/nova-clear-banner.webp","./assets/finance/stock-buy-20261209/nova-reduced-banner.webp","./assets/finance/stock-buy-20261209/nova-sold-banner.webp");

ASSETS.push("./assets/finance/retirement-overview-banner.webp");

ASSETS.push('./bond-approved.js?v=bond-manage-legible1',...['manage','details','sell','sold','maturity'].map(face=>'./assets/finance/bond-approved/'+face+'.webp'));

ASSETS.push("./assets/finance/retirement-overview-full-review.webp");

ASSETS.push(...['quote','loan','success','failure'].map(kind=>'./assets/fast-track/digital-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','success','failure'].map(kind=>'./assets/fast-track/clinic-equity-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/commercial-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/breakfast-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/campus-print-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/water-station-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/car-wash-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/weekend-market-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/parcel-lockers-'+kind+'-approved.webp'));

ASSETS.push(...['quote','loan','receipt'].map(kind=>'./assets/fast-track/pet-wash-'+kind+'-approved.webp'));

ASSETS.push(...['single','multiple','sale'].map(face=>'./assets/fast-track/asset-management-'+face+'.webp'));

ASSETS.push("./batch.js?v=pt-mha-map13");

ASSETS.push("./bond-approved.js?v=bond-manage-legible1");

ASSETS.push("./investment-receipts.css?v=bond-manage-legible1");

ASSETS.push("./insurance-approved.js?v=20261218-premium-reviewed1");

ASSETS.push("./stock-pages.js?v=20261218-stock-add-reviewed1");

ASSETS.push(...[6,12,36,60].map(term=>'./assets/finance/bond-approved/bought-'+term+'.webp'),'./assets/insurance-approved/premium-reviewed.webp','./assets/finance/stock-reviewed/add.webp','./assets/finance/stock-reviewed/held.webp');

ASSETS.push('./career-learning.css?v=server-shifts1','./career-learning-pages.js?v=pt-mha-map13','./assets/career/hospital/doctor/profile-reviewed.webp');

ASSETS.push(...['attending','senior','director'].map(stage=>'./assets/career/hospital/doctor/profile-'+stage+'-reviewed.webp'));

ASSETS.push("./career-learning.css?v=server-shifts1");

ASSETS.push("./career-learning-pages.js?v=pt-mha-map13");

ASSETS.push('./assets/career/hospital/doctor/appointment-reviewed.webp');

ASSETS.push('./career-learning-pages.js?v=pt-mha-map13','./hobby-learning.js?v=nail-review2','./hobby-pages.css?v=chef-beef-repeat-recovery1','./hobby-pages.js?v=chef-beef-repeat-recovery1','./shared-interest-pages.js?v=nail-review2','./shared-interest-pages.css?v=nail-review2','./shared-interest-cards.js?v=nail-review2','./shared-interest-selection.js?v=nail-review2','./shared-interest-card-data.js?v=nail-review2','./relationship-ui.js?v=estate-release1','./assets/hobbies/yoga/contact01.png','./assets/hobbies/yoga/contact02.png','./assets/hobbies/yoga/contact03.png','./assets/hobbies/yoga/contact04.png','./assets/hobbies/yoga/contact05.png','./assets/hobbies/yoga/outcome01.png','./assets/hobbies/yoga/outcome02.png','./assets/hobbies/yoga/outcome03.png','./assets/hobbies/yoga/overview.png','./assets/hobbies/yoga/training.png','./assets/hobbies/yoga/trial.png');

ASSETS.push("./assets/small-opportunities/reviewed/subscription-takeover-success-approved.webp","./assets/small-opportunities/reviewed/subscription-takeover-failure-approved.webp","./assets/small-opportunities/reviewed/subscription-takeover-ready-approved.webp","./assets/small-opportunities/reviewed/subscription-takeover-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/laundryshare-success-approved.webp","./assets/small-opportunities/reviewed/laundryshare-failure-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/laundryshare-ready-approved.webp","./assets/small-opportunities/reviewed/laundryshare-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/parking-ready-approved.webp","./assets/small-opportunities/reviewed/parking-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/parking-success-approved.webp","./assets/small-opportunities/reviewed/parking-failure-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/website-ready-approved.webp","./assets/small-opportunities/reviewed/website-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/website-success-approved.webp","./assets/small-opportunities/reviewed/website-failure-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/community-solar-ready-approved.webp","./assets/small-opportunities/reviewed/community-solar-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/chamber-ready-approved.webp");
ASSETS.push("./assets/small-opportunities/reviewed/chamber-loan-approved.webp");
ASSETS.push("./assets/small-opportunities/reviewed/chamber-receipt-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/orchard-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/advertising-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/truck-loan-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/postoffice-decision-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/postoffice-sell-approved.webp","./assets/small-opportunities/reviewed/postoffice-rent-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/vending-restocked-approved.webp");

ASSETS.push("./assets/small-opportunities/reviewed/school-flat-buy-loan.webp");

ASSETS.push('./assets/career/hospital/doctor/life/life-overview.webp');

ASSETS.push("./career-learning.css?v=server-shifts1");

ASSETS.push("./rehab-career.js?v=pt-mha-map13","./rehab-pages.css?v=pt-mha-pay1","./rehab-pages.js?v=pt-mha-map13");
ASSETS.push("./assets/school-career/curly-deputy-scene.png","./assets/school-career/curly-principal-scene.png");

ASSETS.push(
 './assets/career/real-estate/family.webp',
 './assets/career/real-estate/overview.webp',
 './assets/career/real-estate/portrait.webp',
 './assets/career/real-estate/rent1.webp',
 './assets/career/real-estate/rest.webp',
 './assets/career/real-estate/shared.webp',
 './assets/career/real-estate/studio.webp',
 './assets/career/town-stepping-stones/real-estate.webp',
 './assets/school-career/vice-principal/g/computer-lab.webp',
 './assets/school-career/vice-principal/g/lunch-venue.webp',
 './assets/school-career/vice-principal/g/lunchtime-library.webp',
 './assets/school-career/vice-principal/g/proposal-rejected.webp',
 './assets/school-career/vice-principal/g/typhoon-notice.webp'
);

ASSETS.push("./assets/career/restaurant/kitchen-break.png","./assets/career/restaurant/book-prep.svg","./assets/career/restaurant/book-cooking.svg","./assets/career/restaurant/book-management.svg");

ASSETS.push("./assets/career/folio-people.png");

ASSETS.push("./chef-directory.css?v=server-relations1","./chef-directory.webp","./server-chat-days.webp","./server-chat-evenings.webp","./server-chat.webp","./server-front.webp","./server-meal-days.webp","./server-meal-evenings.webp","./server-meal.webp","./server-visit-days.webp","./server-visit-evenings.webp","./server-visit.webp","./server-walk-days.webp","./server-walk-evenings.webp","./server-walk.webp");
ASSETS.push('./assets/hobbies/events/nails/salon.webp','./assets/hobbies/events/nails/ring.webp');
ASSETS.push('./assets/hobbies/events/nails/cherry.webp');
ASSETS.push('./assets/hobbies/events/nails/flower.webp');
ASSETS.push('./assets/hobbies/events/nails/seaside.webp');
ASSETS.push('./assets/hobby-cards-confirmed/header-server.webp','./assets/hobby-cards-confirmed/header-estate.webp');
ASSETS.push(...["chef","nurse","rehab","teacher","doctor","barista","nail-icon","yoga-icon"].map(id=>"./assets/hobby-cards-confirmed/menu-"+id+".webp"));

ASSETS.push(
 './assets/career/hospital/rehab-therapist/classmate-introduction-admin.png',
 './assets/career/hospital/rehab-therapist/classmate-introduction.png',
 './assets/career/hospital/rehab-therapist/classmate-library.png',
 './assets/career/hospital/rehab-therapist/classmate-notes.png',
 './assets/career/hospital/rehab-therapist/classmate-plan.png',
 './assets/career/hospital/rehab-therapist/classmate-presentation.png',
 './assets/career/hospital/rehab-therapist/classmate-snack.png',
 './assets/career/hospital/rehab-therapist/teacher-after-class.png',
 './assets/career/hospital/rehab-therapist/teacher-director-offer.png',
 './assets/career/hospital/rehab-therapist/teacher-encouragement.png',
 './assets/career/hospital/rehab-therapist/teacher-lecture.png',
 './assets/career/hospital/rehab-therapist/teacher-referral.png',
 './assets/career/hospital/rehab-therapist/teacher-revise.png'
);
