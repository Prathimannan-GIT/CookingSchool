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
        var headerHeight = $('.navbar').outerHeight() + 20;

        $('.navbar-nav li a[href^="#"]').each(function () {
            var currLink = $(this);
            var refElement = $(currLink.attr("href"));

            if (refElement.length) {
                if (refElement.position().top - headerHeight <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
                    $('.navbar-nav li').removeClass("active");
                    currLink.parent().addClass("active");
                }
            }
        });
    }

    $('#bs-example-navbar-collapse-1').find('a[href*="#"]:not([href="#"])').click(function (e) {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');

            if (target.length) {
                e.preventDefault();

                // Immediately set active state to avoid lag
                $('.navbar-nav li').removeClass('active');
                $(this).parent().addClass('active');

                $('html,body').animate({
                    scrollTop: (target.offset().top - 70)
                }, 1000);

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
            var activeLink = $('.navbar-nav li a[href="' + hash + '"]');
            if (activeLink.length) {
                $('.navbar-nav li').removeClass('active');
                activeLink.parent().addClass('active');
            }
        } else {
            // Default to Home if no hash
            $('.navbar-nav li').removeClass('active');
            $('.navbar-nav li a[href="#home"]').parent().addClass('active');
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

