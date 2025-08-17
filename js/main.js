(function ($) {
    "use strict";

    // Superfish on nav menu
    $('.nav-menu').superfish({
        animation: { opacity: 'show' },
        speed: 400
    });

    // Typed Initiate
    if ($('.top-header h2').length == 1) {
        var typed_strings = $('.top-header p').text();
        var typed = new Typed('.top-header h2', {
            strings: typed_strings.split(', '),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true
        });
    }

    // Mobile Navigation
    if ($('#nav-menu-container').length) {
        var $mobile_nav = $('#nav-menu-container').clone().prop({ id: 'mobile-nav' });
        $mobile_nav.find('> ul').attr({ 'class': '', 'id': '' });
        $('body').append($mobile_nav);
        $('body').prepend('<button type="button" id="mobile-nav-toggle"><i class="fa fa-bars"></i></button>');
        $('body').append('<div id="mobile-body-overly"></div>');
        $('#mobile-nav').find('.menu-has-children').prepend('<i class="fa fa-chevron-down"></i>');

        $(document).on('click', '.menu-has-children i', function (e) {
            $(this).next().toggleClass('menu-item-active');
            $(this).nextAll('ul').eq(0).slideToggle();
            $(this).toggleClass("fa-chevron-up fa-chevron-down");
        });

        $(document).on('click', '#mobile-nav-toggle', function (e) {
            $('body').toggleClass('mobile-nav-active');
            $('#mobile-nav-toggle i').toggleClass('fa-times fa-bars');
            $('#mobile-body-overly').toggle();
        });

        $(document).click(function (e) {
            var container = $("#mobile-nav, #mobile-nav-toggle");
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('#mobile-nav-toggle i').toggleClass('fa-times fa-bars');
                    $('#mobile-body-overly').fadeOut();
                }
            }
        });
    } else if ($("#mobile-nav, #mobile-nav-toggle").length) {
        $("#mobile-nav, #mobile-nav-toggle").hide();
    }

    // Smooth scrolling on the navbar links
    $(".nav-menu a, #mobile-nav a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();

            $('html, body').animate({
                scrollTop: $(this.hash).offset().top
            }, 1500, 'easeInOutExpo');

            if ($(this).parents('.nav-menu').length) {
                $('.nav-menu .menu-active').removeClass('menu-active');
                $(this).closest('li').addClass('menu-active');
            }
        }
    });

    // Stick the header at top on scroll
    $(".header").sticky({ topSpacing: 0, zIndex: '50' });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // Skills section
    $('.skills').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, { offset: '80%' });

    // jQuery counterUp
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 1000
    });

    // Testimonials carousel
    $(".testimonials-carousel").owlCarousel({
        autoplay: true,
        dots: true,
        loop: true,
        items: 1
    });

    // Swiper initialization for portfolio (without controls)
    var swiper = new Swiper('.portfolio-swiper', {
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false
        },
        slidesPerView: 1,
        spaceBetween: 30,
        breakpoints: {
            768: {
                slidesPerView: 2
            },
            1024: {
                slidesPerView: 3
            }
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        }
    });

    /* Portfolio Modal with Multiple Images*/
    $(function () {
    const projectImages = {
        project1: {
            before: ["img/shoe1b.jpg", "img/shoe2b.jpg", "img/shoe3b.jpg", "img/shoe4b.jpg","img/shoe5b.jpg"],
            after:  ["img/shoe1a.jpg", "img/shoe2a.jpg", "img/shoe3a.jpg", "img/shoe4a.jpg","img/shoe5a.jpg"]
        },
        project2: {
            before: ["img/jwel_b1.jpg", "img/jwel_b2.jpg", "img/jwel_b3.jpg", "img/jwel_b4.jpg"],
            after:  ["img/jwel_a1.jpg",  "img/jwel_a2.jpg",  "img/jwel_a3.jpg",  "img/jwel_a4.jpg"]
        },
         project3: {
            before: ["img/modal_b1.jpg", "img/modal_b2.jpg", "img/modal_b3.jpg", "img/modal_b4.jpg","img/modal_b5.jpg"],
            after:  ["img/modal_a1.jpg", "img/modal_a2.jpg", "img/modal_a3.jpg", "img/modal_a4.jpg","img/modal_a5.jpg"]
        },
        project4: {
            before: ["img/bag_b1.jpg", "img/bag_b2.jpg", "img/bag_b3.jpg", "img/bag_b4.jpg","img/bag_b5.jpg", "img/bag_b6.jpg", "img/bag_b7.jpg", "img/bag_b8.jpg"],
            after:  ["img/bag_a1.jpg",  "img/bag_a2.jpg",  "img/bag_a3.jpg",  "img/bag_a4.jpg","img/bag_a5.jpg",  "img/bag_a6.jpg",  "img/bag_a7.jpg",  "img/bag_a8.jpg"]
        }
    };

    const modal = $("#portfolioModal");
    const modalContent = $(".comparison-container");
    const closeBtn = $(".modal .close");

    $(".portfolio-card").off("click").on("click", function (e) {
        if (e.isTrigger) return; 

        const projectKey = $(this).data("project");
        if (!projectKey || !projectImages[projectKey]) return;

        const images = projectImages[projectKey];
        modalContent.empty();
        modalContent.append(`
            <div class="comparison-heading-row">
                <h4>Before</h4>
                <h4>After</h4>
            </div>
        `);

        const maxLen = Math.max(images.before.length, images.after.length);
        for (let i = 0; i < maxLen; i++) {
            modalContent.append(`
                <div class="comparison-row">
                    <div class="comparison-cell">
                        ${images.before[i] ? `<img src="${images.before[i]}" alt="Before ${i+1}">` : ""}
                    </div>
                    <div class="comparison-cell">
                        ${images.after[i] ? `<img src="${images.after[i]}" alt="After ${i+1}">` : ""}
                    </div>
                </div>
            `);
        }

        modal.fadeIn();
    });

    closeBtn.on("click", () => modal.fadeOut());
    $(window).on("click", function (e) {
        if ($(e.target).is(modal)) modal.fadeOut();
    });
});


})(jQuery);
