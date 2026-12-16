
/*
 * ==========================================
 * DYNAMIC WEDDING INVITATION APPLICATION
 * ==========================================
 *
 * Responsibilities:
 * 1. Read wedding configuration
 * 2. Populate invitation information
 * 3. Generate events and gallery
 * 4. Opening animation
 * 5. Wedding countdown
 * 6. Background music
 * 7. WhatsApp sharing
 * 8. Gallery image viewer
 * 9. Google Maps navigation
 * 10. RSVP submission
 */

(() => {

    "use strict";

    // ======================================
    // 1. APPLICATION INITIALIZATION
    // ======================================

    const config = window.WEDDING_CONFIG;

    if (!config) {
        console.error("Wedding configuration not found.");
        return;
    }

    const $ = (selector) => document.querySelector(selector);

    const getElement = (id) => document.getElementById(id);


    // ======================================
    // 2. COMMON UTILITY FUNCTIONS
    // ======================================

    function setText(id, value) {

        const element = getElement(id);

        if (element) {
            element.textContent = value ?? "";
        }

    }


    function setImage(id, source, altText) {

        const image = getElement(id);

        if (!image || !source) {
            if (image) image.hidden = true;
            return;
        }

        image.src = source;

        if (altText) {
            image.alt = altText;
        }

        image.addEventListener("error", () => {
            image.hidden = true;
            console.warn("Unable to load image:", source);
        }, { once: true });

    }


    function setLink(id, url) {

        const element = getElement(id);

        if (!element) return;

        if (!url) {
            element.hidden = true;
            return;
        }

        try {

            const parsedUrl = new URL(url);

            if (parsedUrl.protocol !== "https:") {
                throw new Error("Only HTTPS links are allowed.");
            }

            element.href = parsedUrl.href;
            element.hidden = false;

        } catch (error) {

            element.hidden = true;

            console.warn("Invalid URL:", url);

        }

    }


    // ======================================
    // 3. POPULATE GENERAL INFORMATION
    // ======================================

    function loadGeneralInformation() {

        const general = config.general;

        if (!general) return;

        document.title = general.pageTitle || "Wedding Invitation";

        const blessing = $("[data-content='blessing']");

        if (blessing) {
            blessing.textContent = general.blessing || "";
        }

        const description = $("#invitation-description");

        if (description) {
            description.textContent =
                general.invitationMessage || "";
        }

    }


    // ======================================
    // 4. POPULATE COUPLE INFORMATION
    // ======================================

    function loadCoupleInformation() {

        const couple = config.couple;

        if (!couple) return;

        const brideName = couple.bride?.name || "";
        const groomName = couple.groom?.name || "";

        setText("bride-name", brideName);
        setText("groom-name", groomName);

        setText("closing-bride-name", brideName);
        setText("closing-groom-name", groomName);

        setImage(
            "couple-main-image",
            couple.mainImage,
            `Wedding photograph of ${brideName} and ${groomName}`
        );

    }


    // ======================================
    // 5. POPULATE WEDDING INFORMATION
    // ======================================

    function loadWeddingInformation() {

        const wedding = config.wedding;

        if (!wedding) return;

        setText("wedding-date", wedding.displayDate);
        setText("ceremony-date", wedding.displayDate);
        setText("ceremony-time", wedding.displayTime);

        setText("venue-name", wedding.venue?.name);
        setText("venue-address", wedding.venue?.address);

        setImage(
            "wedding-venue-image",
            wedding.image,
            "Wedding venue decoration"
        );

        setLink(
            "google-maps-link",
            wedding.venue?.mapUrl
        );

    }


    // ======================================
    // 6. GENERATE WEDDING EVENT CARDS
    // ======================================

    function loadWeddingEvents() {

        const container = getElement("events-container");
        const section = getElement("events");

        if (!container || !section) return;

        container.replaceChildren();

        const events = Array.isArray(config.events)
            ? config.events
            : [];

        if (events.length === 0) {
            section.hidden = true;
            return;
        }

        section.hidden = false;

        events.forEach((event) => {

            const card = document.createElement("article");

            card.className = "event-card";

            // Event image

            if (event.image) {

                const image = document.createElement("img");

                image.src = event.image;

                image.alt = event.title || "Wedding event";

                image.loading = "lazy";

                image.addEventListener("error", () => {
                    image.hidden = true;
                }, { once: true });

                card.appendChild(image);

            }

            // Event title

            const title = document.createElement("h3");

            title.textContent = event.title || "Wedding Event";

            card.appendChild(title);

            // Event date

            const date = document.createElement("p");

            date.textContent = event.date || "";

            card.appendChild(date);

            // Event time

            const time = document.createElement("p");

            time.textContent = event.time || "";

            card.appendChild(time);

            // Event venue

            const venue = document.createElement("p");

            venue.textContent = event.venue || "";

            card.appendChild(venue);

            // Event description

            const description = document.createElement("p");

            description.textContent = event.description || "";

            card.appendChild(description);

            // Event location

            if (event.mapUrl) {

                const mapLink = document.createElement("a");

                mapLink.textContent = "View Location";

                mapLink.target = "_blank";

                mapLink.rel = "noopener noreferrer";

                mapLink.className = "event-map-link";

                try {

                    const parsedUrl = new URL(event.mapUrl);

                    if (parsedUrl.protocol === "https:") {

                        mapLink.href = parsedUrl.href;

                    } else {

                        throw new Error("Invalid map URL");

                    }

                    card.appendChild(mapLink);

                } catch (error) {

                    console.warn("Invalid event map URL");

                }

            }

            container.appendChild(card);

        });

    }


    // ======================================
    // 7. GENERATE PHOTO GALLERY
    // ======================================

    function loadPhotoGallery() {

        const container = getElement("gallery-container");
        const section = getElement("gallery");

        if (!container || !section) return;

        container.replaceChildren();

        const photos = Array.isArray(config.gallery)
            ? config.gallery
            : [];

        if (photos.length === 0) {
            section.hidden = true;
            return;
        }

        section.hidden = false;

        photos.forEach((photo, index) => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "gallery-item";

            button.setAttribute(
                "aria-label",
                `View photograph ${index + 1}: ${photo.caption || photo.alt || ""}`
            );

            const image = document.createElement("img");

            image.src = photo.src;

            image.alt = photo.alt || "Wedding photograph";

            image.loading = "lazy";

            image.addEventListener("error", () => {
                button.hidden = true;
            }, { once: true });

            button.appendChild(image);

            if (photo.caption) {

                const caption = document.createElement("span");

                caption.textContent = photo.caption;

                button.appendChild(caption);

            }

            button.addEventListener("click", () => {

                openGalleryImage(photo);

            });

            container.appendChild(button);

        });

    }


    // ======================================
    // 8. GALLERY IMAGE VIEWER
    // ======================================

    function openGalleryImage(photo) {

        const dialog = getElement("gallery-viewer");

        const image = getElement("gallery-viewer-image");

        if (!dialog || !image) return;

        image.src = photo.src;

        image.alt = photo.alt || "Wedding photograph";

        if (typeof dialog.showModal === "function") {

            dialog.showModal();

        }

    }


    function initializeGalleryViewer() {

        const dialog = getElement("gallery-viewer");

        const closeButton = getElement("close-gallery");

        if (!dialog || !closeButton) return;

        closeButton.addEventListener("click", () => {

            dialog.close();

        });

        // Close when clicking outside the image.

        dialog.addEventListener("click", (event) => {

            if (event.target === dialog) {
                dialog.close();
            }

        });

    }


    // ======================================
    // 9. OPENING INVITATION
    // ======================================

    function initializeInvitationOpening() {

        const opening = getElement("invitation-opening");

        const main = getElement("main-invitation");

        const button = getElement("open-invitation");

        if (!opening || !main || !button) return;

        document.body.classList.add("js-enabled");

        document.body.classList.add("invitation-not-opened");

        main.inert = true;

        main.setAttribute("aria-hidden", "true");

        main.setAttribute("tabindex", "-1");

        button.addEventListener("click", () => {

            document.body.classList.remove("invitation-not-opened");

            document.body.classList.add("invitation-opened");

            opening.setAttribute("aria-hidden", "true");

            main.inert = false;

            main.removeAttribute("aria-hidden");

            main.focus();

        });

    }


    // ======================================
    // 10. WEDDING COUNTDOWN
    // ======================================

    let countdownInterval = null;

    function initializeCountdown() {

        const targetDate = Date.parse(
            config.wedding?.dateTime || ""
        );

        if (Number.isNaN(targetDate)) {

            console.error("Invalid wedding date.");

            return;

        }

        const updateCountdown = () => {

            const remaining = targetDate - Date.now();

            const countdownElements = {
                days: getElement("countdown-days"),
                hours: getElement("countdown-hours"),
                minutes: getElement("countdown-minutes"),
                seconds: getElement("countdown-seconds")
            };

            if (remaining <= 0) {

                Object.values(countdownElements).forEach((element) => {

                    if (element) element.textContent = "00";

                });

                clearInterval(countdownInterval);

                return;

            }

            const days = Math.floor(
                remaining / (1000 * 60 * 60 * 24)
            );

            const hours = Math.floor(
                (remaining / (1000 * 60 * 60)) % 24
            );

            const minutes = Math.floor(
                (remaining / (1000 * 60)) % 60
            );

            const seconds = Math.floor(
                (remaining / 1000) % 60
            );

            if (countdownElements.days) {
                countdownElements.days.textContent =
                    String(days).padStart(2, "0");
            }

            if (countdownElements.hours) {
                countdownElements.hours.textContent =
                    String(hours).padStart(2, "0");
            }

            if (countdownElements.minutes) {
                countdownElements.minutes.textContent =
                    String(minutes).padStart(2, "0");
            }

            if (countdownElements.seconds) {
                countdownElements.seconds.textContent =
                    String(seconds).padStart(2, "0");
            }

        };

        updateCountdown();

        countdownInterval = setInterval(updateCountdown, 1000);

    }


    // ======================================
    // 11. BACKGROUND MUSIC
    // ======================================

    
    function initializeBackgroundMusic() {

        const musicConfig = config.music;

        const audio = getElement("background-music");

        const button = getElement("music-toggle");

        if (!audio || !button) return;

        if (!musicConfig?.enabled || !musicConfig.file) {

            button.hidden = true;

            return;

        }

        audio.src = musicConfig.file;

        audio.loop = musicConfig.loop ?? true;

        const volume = Number(musicConfig.defaultVolume ?? 0.5);

        audio.volume = Number.isFinite(volume)
            ? Math.min(1, Math.max(0, volume))
            : 0.5;

        // Update button according to playback state.

        function updateMusicButton(isPlaying) {

            button.textContent = isPlaying ? "♫" : "♪";

            button.setAttribute(
                "aria-label",
                isPlaying
                    ? "Pause background music"
                    : "Play background music"
            );

            button.setAttribute(
                "aria-pressed",
                String(isPlaying)
            );

        }

        // Start or pause music.

        button.addEventListener("click", async () => {

            try {

                if (audio.paused) {

                    await audio.play();

                } else {

                    audio.pause();

                }

            } catch (error) {

                console.error(
                    "Unable to play wedding music:",
                    error
                );

            }

        });

        // Synchronise UI with actual audio state.

        audio.addEventListener("play", () => {

            updateMusicButton(true);

        });

        audio.addEventListener("pause", () => {

            updateMusicButton(false);

        });

        audio.addEventListener("ended", () => {

            updateMusicButton(false);

        });

        audio.addEventListener("error", () => {

            console.error("Wedding music file could not be loaded.");

            updateMusicButton(false);

        });

        updateMusicButton(false);

    }



    // ======================================
    // 12. WHATSAPP INVITATION SHARING
    // ======================================

    
    function initializeWhatsAppSharing() {

        const button = getElement("whatsapp-share");

        if (!button) return;

        if (!config.sharing?.enabled) {

            button.hidden = true;

            return;

        }

        button.addEventListener("click", () => {

            const weddingDate =
                config.wedding?.displayDate || "";

            const invitationUrl =
                window.location.href;

            const message = (
                config.sharing.message || ""
            )
                .replaceAll("{date}", weddingDate)
                .replaceAll("{url}", invitationUrl);

            const whatsappUrl =
                "https://wa.me/?text=" +
                encodeURIComponent(message);

            window.open(
                whatsappUrl,
                "_blank",
                "noopener,noreferrer"
            );

        });

    }



    // ======================================
    // 13. RSVP FORM
    // ======================================

    function initializeRSVP() {

        const form = getElement("rsvp-form");

        const section = getElement("rsvp");

        const status = getElement("rsvp-status");

        const submitButton = getElement("rsvp-submit");

        if (!form || !section || !status || !submitButton) return;

        const rsvpConfig = config.rsvp;

        if (!rsvpConfig?.enabled) {

            section.hidden = true;

            return;

        }

        const phoneInput = getElement("guest-phone");

        const guestCountInput = getElement("guest-count");

        if (!rsvpConfig.allowPhoneNumber) {

            phoneInput.closest(".form-group").hidden = true;

        }

        if (!rsvpConfig.allowGuestCount) {

            guestCountInput.closest(".form-group").hidden = true;

        }

        guestCountInput.max = String(
            rsvpConfig.maximumGuests || 20
        );

        form.addEventListener("submit", async (event) => {

            event.preventDefault();

            if (!form.reportValidity()) return;

            if (!rsvpConfig.endpoint) {

                status.textContent =
                    "RSVP submission is not configured yet. Please contact the hosts.";

                return;

            }

            const attendance =
                getElement("attendance").value;

            const guestCount = Number(guestCountInput.value);

            if (
                attendance === "yes" &&
                (
                    guestCount < 1 ||
                    guestCount > (rsvpConfig.maximumGuests || 20)
                )
            ) {

                status.textContent = "Please enter a valid guest count.";

                guestCountInput.focus();

                return;

            }

            const payload = {

                guestName: getElement("guest-name").value.trim(),

                guestPhone: rsvpConfig.allowPhoneNumber
                    ? phoneInput.value.trim()
                    : "",

                attendance: attendance,

                guestCount: attendance === "yes"
                    ? guestCount
                    : 0,

                message: getElement("guest-message").value.trim(),

                submittedAt: new Date().toISOString()

            };

            submitButton.disabled = true;

            status.textContent = "Submitting your RSVP...";

            try {

                const response = await fetch(
                    rsvpConfig.endpoint,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "text/plain;charset=UTF-8"
                        },

                        body: JSON.stringify(payload)

                    }
                );

                if (!response.ok) {

                    throw new Error("RSVP server returned an error.");

                }

                const result = await response.json();

                if (result.success !== true) {

                    throw new Error(
                        result.message || "RSVP submission failed."
                    );

                }

                status.textContent =
                    "Thank you! Your RSVP has been submitted.";

                form.reset();

            } catch (error) {

                console.error("RSVP submission error:", error);

                status.textContent =
                    "Unable to submit RSVP. Please try again later.";

            } finally {

                submitButton.disabled = false;

            }

        });

    }

    function loadFamilyInformation() {

        const family = config.family;

        if (!family) return;

        setText(
            "bride-family-details",
            family.brideFamily?.details
        );

        setText(
            "groom-family-details",
            family.groomFamily?.details
        );

        const brideHeading = $(".bride-family h3");
        const groomHeading = $(".groom-family h3");

        if (brideHeading) {
            brideHeading.textContent =
                family.brideFamily?.title || "Bride's Family";
        }

        if (groomHeading) {
            groomHeading.textContent =
                family.groomFamily?.title || "Groom's Family";
        }

    }


    // ======================================
    // 14. APPLICATION STARTUP
    // ======================================

    function initializeApplication() {

        loadGeneralInformation();

        loadCoupleInformation();

        loadFamilyInformation();

        loadWeddingInformation();

        loadWeddingEvents();

        loadPhotoGallery();

        initializeGalleryViewer();

        initializeInvitationOpening();

        initializeCountdown();

        initializeBackgroundMusic();

        initializeWhatsAppSharing();

        initializeRSVP();

        console.log(
            "Wedding invitation initialized successfully."
        );

    }


    // Start application.

    initializeApplication();


})();