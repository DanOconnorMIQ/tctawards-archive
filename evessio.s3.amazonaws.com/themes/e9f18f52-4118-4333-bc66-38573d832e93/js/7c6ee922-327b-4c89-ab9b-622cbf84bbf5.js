$(document).ready(function() {
    
    var eventUUID = $('meta[name=event-uuid]').attr("content");
    var exhibitor = $('#Exhibitor-zone-normal');
    var exhibitorSmall = $('#Exhibitor-zone-small');
    var circDataEvents = {
        '53190266-c579-4fee-9ddc-299817dd24be': 'Med-Tech Expo 2020',
        '5201a4b4-1e08-46e0-bfb3-b969a2d70f64': 'TCT 360',
        '9e4bf8d3-194f-4774-88e9-e5426cba59b4': 'Interplas 2021',
    }
    
    // only do Circdata URL manipulation for the designated events
    if ((exhibitor.length || exhibitorSmall.length) && circDataEvents[eventUUID]){
        /*
            Build links to circdata portal
            https://imago.circdata-fusion.co.uk/SingleSignOn/ToFusionExhibit/ByProvider?provider=EvessioExhibitor&eventId=
        */
        
        var exhibitorUUID = exhibitor.data('exhibitorUuid');
        var exhibitorName = exhibitor.data('exhibitorName');
        var eventCode = $('meta[name=event-code]').attr("content");
        
        //var urlRoot = 'https://rapidnews.circdata-fusion.co.uk/SingleSignOn/ToFusionExhibit/ByProvider?provider=EvessioExhibitor&eventId='+eventUUID+'&externalId='+exhibitorUUID;
        var urlRoot = 'https://circdatafusion.circdata-fusion.co.uk/SingleSignOn/ToFusionExhibit/ByProvider/Index?provider=EvessioExhibitor&eventId='+eventUUID+'&externalId='+exhibitorUUID;        
        // left nav
        [exhibitor, exhibitorSmall].forEach(function(menuType){
            if (menuType){
                var leftMenuLink = menuType.find('#menu-item-public-profile');
                
                if (leftMenuLink.length){
                    var leftMenuLinkA = leftMenuLink.find('a');
                    leftMenuLinkA.attr('href', urlRoot);
                    leftMenuLinkA.attr('target', '_blank');
                    leftMenuLinkA.html('Exhibitor Profile')
                }
            }
        });
        
        
        // exhibitor manual nav
        var manualMenu = $('.exhibitor-zone-menu');
        manualMenu.each(function(){
            var menu = $(this);
            var menuNode = $('<li/>');
            var link = $('<a/>');
            link.attr('href', urlRoot);
            link.attr('target', '_blank');
            link.attr('class', 'body-bg');
            link.html('Exhibitor Profile');
            menuNode.append(link);
            menu.find('li:eq(0)').after(menuNode);
        });
    }
    
    var totalHeight,
        menu = $('.horizontal-menu'),
        header = $('.ev-header-full-screen'),
        menuHeight = $('.horizontal-menu').outerHeight(),
        menuPosition,
        height;
        
    if (!document.querySelector('.ev-header-full-screen')) {
        menu.css('position', 'relative');
        menu = $('.horizontal-menus');
    }
    else if (document.querySelector('.ev-horizontal-menu-anchor:not(.no-anchor)') &&
        $('.ev-header-full-screen').offset().top > $('.ev-horizontal-menu-anchor:not(.no-anchor)').offset().top) {
            menu.css('position', 'relative');
            menu = $('.horizontal-menus');
    }
    
    if (document.querySelector('.horizontal-menu') && !document.querySelector('.horizontal-menu .menus-list .name')) {
        $('.horizontal-menu .menus-list li:nth-child(2)').css('margin-top', '0');
        $('.horizontal-menu .menus-list').css('margin-top', '0');
    }
    
    // do column height matching for any elements with class set
    $('.col-match-height').matchHeight();
        
    // add toggle function for agenda descriptions
    $('.ev-agenda-item-detail-toggle').click(function() {
        target = $(this).data("target");
        fa = $(":first-child", this);
        $('#' + target).toggle();
        if (fa.hasClass('fa-angle-down')) {
            fa.removeClass('fa-angle-down').addClass('fa-angle-up');
            $(this).parent().addClass('open');
        } else {
            fa.removeClass('fa-angle-up').addClass('fa-angle-down');
            $(this).parent().removeClass('open');
        }
    });
    
    //$('.ev-horizontal-menu-anchor:not(.no-anchor)').css('height', menuHeight);

    
    $('.panel-title').bind('click', function() {
        headerResize();
    });
    
    // Temporary solution
    if ($('.burger-button').css('font-size') != '16px') {
        $('.burger-button').css('display', 'none');
    }
    // End of temporary solution
    
    $('.burger-button').bind('click', function() {
        $(this).siblings('.menus-list').toggleClass('open');
        $(this).children('.fa').toggleClass('fa-times fa-bars');
        menuAnchorResize();
    });

    setTimeout(function() {
        var scroll = $(document).scrollTop();
        
        if (scroll !== 0 && scroll < totalHeight) {
            menu.css('top', totalHeight - scroll);
        }
        else if (scroll !== 0 && scroll >= totalHeight) {
            menu.css('top', '0');
        }
        
        menuPosition = window.innerHeight;
    });    
    
    height = window.innerHeight;

    headerResize();
    verticalMenuOpening();
    menuAlign();

    $(window).resize(function() {
        headerResize();
        menuAlign();
        
        var delta = window.innerHeight - height;
        height = window.innerHeight;
        var pos = parseInt(menu.css('top'));
        menuPosition = window.innerHeight;
        
        if (pos != 0) {
            menu.css('top', pos + delta);
        }
        
        var elem =  $('.menus-list li ul');
        elem.css({'opacity': 0, 'transition': 'none'});
        setTimeout(function() {
            elem.css({'opacity': '', 'transition': ''});
        });
    });
    
    function headerResize() {
        setTimeout(function() {
            totalHeight = window.innerHeight;
            header.css('height', totalHeight);
            
            //if (document.getElementById('footer')) {
                //var footerHeight = $('#footer').outerHeight();
                //$('body').css('padding-bottom', footerHeight);
            //}
        });
    }
    
    function menuAnchorResize() {
        menuHeight = $('.horizontal-menu').outerHeight();
        //$('.ev-horizontal-menu-anchor:not(.no-anchor)').css('height', menuHeight);
    }
    
    function verticalMenuOpening() {
        var clientWidth = document.documentElement.clientWidth,
            menu = $('.vertical-menu'),
            menuPosition, indentLeft, indentRight;
        
        for (var i = 0; i < menu.length; i++) {
            menuPosition = $(menu[i]).offset().left;
            indentLeft = clientWidth - menuPosition;
            indentRight = clientWidth - (indentLeft + $(menu[i]).innerWidth());
            if (indentLeft < indentRight) {
                $(menu[i]).addClass('right');
            }
            else {
                $(menu[i]).removeClass('right');
            }
        }
    }

    function menuAlign() {
        if ($('.ev-horizontal-menu-anchor').innerHeight() > 100 && document.documentElement.clientWidth > 1000) {
            $('.menus-list').addClass('long');
        }
        else {
            $('.menus-list').removeClass('long');
        }
        
        menuAnchorResize();
    }

    $(window).scroll(function() {
        var scrolling = $(document).scrollTop();
        
        if ($(document).scrollTop() < menuPosition) {
            menu.css('top', menuPosition - scrolling);
        }
        else {
            menu.css('top', '0');
        }
    });

});
