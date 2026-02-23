"use strict";


jQuery(document).ready(function ($) {


    /*---------------------------------------------*
     * Mobile menu
     ---------------------------------------------*/
    /*---------------------------------------------*
     * Navbar Active State and Smooth Scroll
     ---------------------------------------------*/
    function updateActiveNav() {
        var scrollPos = $(window).scrollTop();
        // Use new header element; fallback to 80px if not present
        var headerEl = $('header.header');
        var headerHeight = (headerEl.length ? headerEl.outerHeight() : 80) + 20;

        var activeSectionFound = false;
        // Collect all unique section links (deduplicated by href)
        var seen = {};
        var links = [];
        $('.navbar-nav li a[href^="#"], .header-center li a[href^="#"], .mobile-menu li a[href^="#"]').each(function () {
            var href = $(this).attr('href');
            if (!seen[href]) { seen[href] = true; links.push(href); }
        });

        // Find which section we're currently in (bottom-to-top scan for last match)
        var currentSection = null;
        for (var i = 0; i < links.length; i++) {
            var refElement = $(links[i]);
            if (refElement.length) {
                var sectionTop = refElement.offset().top - headerHeight - 10;
                if (scrollPos >= sectionTop) {
                    currentSection = links[i];
                }
            }
        }

        if (currentSection) {
            $('.navbar-nav li, .header-center li, .mobile-menu li').removeClass('active');
            $('a[href="' + currentSection + '"]').each(function () {
                $(this).parent().addClass('active');
            });
            activeSectionFound = true;
        }

        // If nothing matched (top of page), activate Home
        if (!activeSectionFound && scrollPos < 50) {
            $('.navbar-nav li, .header-center li, .mobile-menu li').removeClass('active');
            $('a[href="#home"]').each(function () {
                $(this).parent().addClass('active');
            });
        }
    }

    $('.header-center, .mobile-menu, #bs-example-navbar-collapse-1').find('a[href*="#"]:not([href="#"])').click(function (e) {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');

            if (target.length) {
                e.preventDefault();

                // Immediately set active state to avoid lag
                $('.navbar-nav li, .header-center li, .mobile-menu li').removeClass('active');
                $(this).parent().addClass('active');

                $('html,body').animate({
                    scrollTop: (target.offset().top - 70)
                }, 1000);

                if ($('.hamburger').is(':visible') && $('.mobile-menu').hasClass('active')) {
                    $('.hamburger').trigger('click');
                }

                if ($('.navbar-toggle').css('display') != 'none') {
                    $(this).parents('.container').find(".navbar-toggle").trigger("click");
                }
                return false;
            }
        }
    });

    // Update active nav on scroll
    $(window).on('scroll', updateActiveNav);

    // Initial sync on load and hash change
    $(window).on('load hashchange', function () {
        var hash = window.location.hash;
        if (hash) {
            var activeLink = $('.navbar-nav li a[href="' + hash + '"], .header-center li a[href="' + hash + '"], .mobile-menu li a[href="' + hash + '"]');
            if (activeLink.length) {
                $('.navbar-nav li, .header-center li, .mobile-menu li').removeClass('active');
                activeLink.parent().addClass('active');
            }
        } else {
            // Default to Home if no hash
            $('.navbar-nav li, .header-center li, .mobile-menu li').removeClass('active');
            // Try to set Home as active if it exists
            var homeLink = $('.header-center li a[href="#home"], .navbar-nav li a[href="#home"], .mobile-menu li a[href="#home"]');
            if (homeLink.length) homeLink.parent().addClass('active');
        }
        updateActiveNav();
    });



    /*---------------------------------------------*
     * STICKY scroll
     ---------------------------------------------*/

    $.localScroll();



    /*---------------------------------------------*
     * WOW
     ---------------------------------------------*/

    var wow = new WOW({
        mobile: false // trigger animations on mobile devices (default is true)
    });
    wow.init();


    /*---------------------------------------------*
     * Counter 
     ---------------------------------------------*/

    $('.statistic-counter').counterUp({
        delay: 10,
        time: 2000
    });
    $('.statistic').counterUp({
        delay: 10,
        time: 2000
    });





    /* ---------------------------------------------------------------------
     Carousel
     ---------------------------------------------------------------------= */

    $('.main_home_slider').owlCarousel({
        responsiveClass: true,
        autoplay: false,
        items: 1,
        loop: true,
        dots: true,
        nav: false,
        navText: [
            "<i class='lnr lnr-chevron-left'></i>",
            "<i class='lnr lnr-chevron-right'></i>"
        ],
        autoplayHoverPause: true

    });


    $('.main_team_content').owlCarousel({
        responsiveClass: true,
        autoplay: false,
        items: 1,
        loop: true,
        dots: false,
        nav: true,
        navText: [
            "<i class='lnr lnr-chevron-left'></i>",
            "<i class='lnr lnr-chevron-right'></i>"
        ],
        autoplayHoverPause: true

    });


    $('.main_blog').owlCarousel({
        responsiveClass: true,
        autoplay: false,
        items: 4,
        loop: true,
        dots: false,
        nav: true,
        margin: 30,
        navText: [
            "<i class='lnr lnr-chevron-left'></i>",
            "<i class='lnr lnr-chevron-right'></i>"
        ],
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 4
            }
        }

    });

    $('.main_gellary_content').owlCarousel({
        responsiveClass: true,
        autoplay: false,
        items: 1,
        loop: true,
        dots: false,
        nav: true,
        navText: [
            "<i class='lnr lnr-chevron-left'></i>",
            "<i class='lnr lnr-chevron-right'></i>"
        ],
        autoplayHoverPause: true

    });




    //	$('.chart').easyPieChart({
    //		animate: 2000,
    //           scaleColor: false,
    //            lineWidth: 10,
    //            lineCap: 'square',
    //            size: 130,
    //            trackColor: false,
    //           barColor: '#498af3',
    //            onStep: function (from, to, percent) {
    //                $(this.el).find('.percent').text(Math.round(percent));
    //            }
    //	});











    // main-menu-scroll

    jQuery(window).scroll(function () {
        var top = jQuery(document).scrollTop();
        var height = 300;
        //alert(batas);

        if (top > height) {
            jQuery('.navbar-fixed-top').addClass('menu-scroll');
        } else {
            jQuery('.navbar-fixed-top').removeClass('menu-scroll');
        }
    });

    // scroll Up

    $(window).scroll(function () {
        if ($(this).scrollTop() > 600) {
            $('.scrollup').fadeIn('slow');
        } else {
            $('.scrollup').fadeOut('slow');
        }
    });
    $('.scrollup').click(function () {
        $("html, body").animate({ scrollTop: 0 }, 1000);
        return false;
    });



    //    $('#menu').slicknav();

    $('#mixcontent').mixItUp({
        animation: {
            animateResizeContainer: false,
            effects: 'fade rotateX(-45deg) translateY(-10%)'
        }
    });


    $('.dropdown-menu').click(function (e) {
        e.stopPropagation();
    });


    //End
});




$(document).on("scroll", function () {
    if ($(document).scrollTop() > 120) {
        $("nav").addClass("small");
    } else {
        $("nav").removeClass("small");
    }
});

$(document).on('click', '.navbar-collapse.in', function (e) {
    if ($(e.target).is('a')) {
        $(this).collapse('hide');
    }
});

