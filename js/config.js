
/*
 * ==========================================
 * DYNAMIC WEDDING INVITATION CONFIGURATION
 * ==========================================
 *
 * Update wedding information in this file.
 * Avoid modifying app.js for content changes.
 */

window.WEDDING_CONFIG = {

    // ======================================
    // 1. General Information
    // ======================================

    general: {
        pageTitle: "Wedding Invitation",
        language: "en",
        blessing: "॥ ஸ்ரீ ॥",
        invitationMessage:
            "With immense joy and happiness, we invite you to join us and bless our new beginning."
    },


    // ======================================
    // 2. Couple Information
    // ======================================

    couple: {

        bride: {
            name: "Bride Name",
            image: "assets/images/couple/bride.jpg"
        },

        groom: {
            name: "Groom Name",
            image: "assets/images/couple/groom.jpg"
        },

        mainImage: "assets/images/couple/couple-main.jpg"

    },


    // ======================================
    // 3. Wedding Information
    // ======================================

    wedding: {

        // ISO 8601 date-time with India timezone.
        // Replace this example with the actual date and time.

        dateTime: "2027-01-25T06:00:00+05:30",

        displayDate: "25 January 2027",
        displayTime: "06:00 AM",

        venue: {
            name: "Wedding Hall",
            address: "Wedding Hall Address, City, State",

            // Add the actual Google Maps directions URL.
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Wedding+Hall"
        },

        image: "assets/images/decorations/wedding-venue.jpg"

    },


    // ======================================
    // 4. Family Information
    // ======================================

    family: {

        brideFamily: {
            title: "Bride's Family",
            details: "Bride's Parents and Family"
        },

        groomFamily: {
            title: "Groom's Family",
            details: "Groom's Parents and Family"
        }

    },


    // ======================================
    // 5. Wedding Events
    // ======================================

    events: [

        {
            id: "reception",

            title: "Reception",
            date: "24 January 2027",
            time: "06:00 PM",

            venue: "Wedding Hall",
            address: "Wedding Hall Address",

            description:
                "Join us for an evening of celebration and happiness.",

            image: "assets/images/gallery/reception.jpg",

            mapUrl: "https://www.google.com/maps/search/?api=1&query=Wedding+Hall"
        },

        {
            id: "muhurtham",

            title: "Muhurtham",
            date: "25 January 2027",
            time: "06:00 AM",

            venue: "Wedding Hall",
            address: "Wedding Hall Address",

            description:
                "Join us as we begin our beautiful journey together.",

            image: "assets/images/gallery/muhurtham.jpg",

            mapUrl: "https://www.google.com/maps/search/?api=1&query=Wedding+Hall"
        }

    ],


    // ======================================
    // 6. Photo Gallery
    // ======================================

    gallery: [

        {
            src: "assets/images/gallery/photo-1.jpg",
            alt: "Couple photograph",
            caption: "A Beautiful Beginning"
        },

        {
            src: "assets/images/gallery/photo-2.jpg",
            alt: "Couple photograph",
            caption: "Together Forever"
        },

        {
            src: "assets/images/gallery/photo-3.jpg",
            alt: "Couple photograph",
            caption: "Our Happy Moments"
        },

        {
            src: "assets/images/gallery/photo-4.jpg",
            alt: "Couple photograph",
            caption: "Memories to Cherish"
        }

    ],


    // ======================================
    // 7. Background Music
    // ======================================

    music: {

        enabled: true,

        file: "assets/audio/wedding-music.mp3",

        autoplay: false,

        loop: true,

        defaultVolume: 0.5

    },


    // ======================================
    // 8. WhatsApp Sharing
    // ======================================

    sharing: {

        enabled: false,

        message:
            "We warmly invite you to celebrate our wedding. Join us on {date}. View our wedding invitation: {url}"

    },


    // ======================================
    // 9. RSVP Configuration
    // ======================================

    rsvp: {

        enabled: false,

        // Configure the Google Apps Script endpoint later.
        endpoint: "",

        allowPhoneNumber: true,

        allowGuestCount: true,

        maximumGuests: 20

    }

};