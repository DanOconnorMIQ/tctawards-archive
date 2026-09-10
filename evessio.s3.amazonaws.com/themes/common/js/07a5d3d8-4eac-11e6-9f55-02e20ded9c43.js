/**
 * update: evessio/app_admin/static/assets/js/evessioDefault.js
 * v1.1.4
 */

var BASKET_EMAIL_REGEXP = /^[a-zA-Z0-9_!#$%&'*+\-\/=?^`\.{|}~]+([\.-]?[a-zA-Z0-9_!#$%&'*+\-\/=?^`\.{|}~]+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;

var global = {};
var notificationManager = null;

// callback for google maps API
function googleMapsCallback(){
  var event = new CustomEvent("gmapsLoaded");
  document.dispatchEvent(event);
  // to listen for this event
  // obj.addEventListener("googleMapsCallback", function(e){ console.log(e.detail.name)});
}

/**
 * Attaches a callback to a script element to be executed once the script has been loaded.
 * Handles both modern browsers and legacy Internet Explorer versions (IE <= 9).
 *
 * @param {HTMLScriptElement} scriptEl - The script element to monitor for loading completion.
 * @param {Function} callback - The function to execute once the script is loaded.
 * @return {void} Does not return a value.
 */
function evOnScriptLoad(scriptEl, callback) {
  if (!callback) {
    return;
  }

  // If already loaded
  if (scriptEl.readyState) {
    // IE <= 9
    if (scriptEl.readyState === "loaded" || scriptEl.readyState === "complete") {
      callback();
    } else {
      scriptEl.onreadystatechange = function () {
        if (scriptEl.readyState === "loaded" || scriptEl.readyState === "complete") {
          scriptEl.onreadystatechange = null;
          callback();
        }
      };
    }
  } else {
    // Modern browsers
    if (scriptEl.getAttribute("data-loaded")) {
      callback();
    } else {
      scriptEl.addEventListener("load", function () {
        scriptEl.setAttribute("data-loaded", "1");
        callback();
      });
    }
  }
}

/**
 * Adds a script resource to the document by dynamically creating a script element.
 * Avoids adding duplicate scripts by checking for existing scripts with the same `src` or `id`.
 *
 * @param {string} src - The source URL of the script to be added.
 * @param {string} [id] - The optional ID to assign to the script element. If an element with this ID already exists, no new script is added.
 * @param {isAsync} [isAsync] - Optional flag to specify whether the script should be loaded asynchronously. Default is true.
 * @param {Function} [callback] - An optional callback function to invoke when the script has been successfully loaded.
 * @return {void} Does not return a value.
 */
function addScriptResource(src, id, isAsync, callback) {
  var d = document;

  // If id already exists
  if (id) {
    var byId = d.getElementById(id);
    if (byId) {
      evOnScriptLoad(byId, callback);
      return;
    }
  }

  // Look for an existing script by src
  var scripts = d.getElementsByTagName("script");
  for (var i = 0; i < scripts.length; i++) {
    if (scripts[i].src && scripts[i].src.indexOf(src) === 0) {
      evOnScriptLoad(scripts[i], callback);
      return;
    }
  }

  // Create new script
  var head = d.getElementsByTagName("head")[0] || d.documentElement;
  var js = d.createElement("script");
  js.type = "text/javascript";
  js.src = src;

  // set async flag if passed, default true
  js.async = (typeof isAsync === "boolean") ? isAsync : true;
  if (id) {
    js.id = id;
  }

  evOnScriptLoad(js, callback);

  js.onerror = function () {
    if (window.console && console.error) {
      console.error("Failed to load script:", src);
    }
  };

  head.appendChild(js);
}

/**
 * Monitors the load status of a CSS file linked in the document. Executes a callback function
 * once the CSS file is loaded successfully. If the CSS file fails to load, an error is logged
 * in the console.
 *
 * @param {HTMLLinkElement} linkEl The HTML link element representing the CSS file to monitor.
 * @param {Function} callback The function to call once the CSS file has loaded successfully.
 * @return {void}
 */
function evOnCssLoad(linkEl, callback) {
  if (!callback) {
    return;
  }

  if (linkEl.getAttribute("data-loaded")) {
    callback();
  } else {
    linkEl.addEventListener("load", function () {
      linkEl.setAttribute("data-loaded", "1");
      callback();
    });
    linkEl.addEventListener("error", function () {
      if (window.console && console.error) {
        console.error("Failed to load CSS:", linkEl.href);
      }
    });
  }
}

/**
 * Adds a CSS resource to the document either by creating a new link element or using an existing one.
 * If a CSS resource with the specified url or id already exists, it will not create a duplicate entry.
 * Optionally, a callback can be executed once the CSS is loaded.
 *
 * @param {string} url The URL of the CSS resource to be added.
 * @param {string} [id] The optional id to assign to the link element. If an element with the same id exists, it will be reused.
 * @param {Function} [callback] A function to be executed when the CSS has been loaded.
 * @return {HTMLLinkElement} The link element that links to the CSS resource.
 */
function addCssResource(url, id, callback) {
  var d = document;

  // Already present by id
  if (id) {
    var byId = d.getElementById(id);
    if (byId) {
      evOnCssLoad(byId, callback);
      return byId;
    }
  }

  // Already present by href
  var links = d.getElementsByTagName("link");
  for (var i = 0; i < links.length; i++) {
    if (links[i].rel === "stylesheet" && links[i].href && links[i].href.indexOf(url) === 0) {
      evOnCssLoad(links[i], callback);
      return links[i];
    }
  }

  // Create new <link>
  var head = d.getElementsByTagName("head")[0] || d.documentElement;
  var link = d.createElement("link");
  if (id) {
    link.id = id;
  }
  link.rel = "stylesheet";
  link.type = "text/css";
  link.href = url;
  link.media = "all";

  evOnCssLoad(link, callback);
  head.appendChild(link);
}

function callAjax(url, method, data, success, fail, beforeSent, successMsg, hideNotification, always){
    $.ajax({
        url: url,
        method: method,
        data: data,
        contentType: 'application/json;charset=UTF-8',
        beforeSend: function (xhr, settings) {
            var csrftoken = $('meta[name=csrf-token]').attr('content');
            if (!/^(GET|HEAD|OPTIONS|TRACE)$/i.test(settings.type) && !this.crossDomain) {
                xhr.setRequestHeader("X-CSRFToken", csrftoken);
            }
            if(typeof beforeSent === 'function'){
                beforeSent();
            }
        }
    }).done(function (response) {
        if (response && response.redirect) {
            window.location.href = response.next_url;
        } else {
            if (typeof success === 'function') {
                success(response);
            }
            if (method.toLowerCase() !== 'get' && !hideNotification) {
                notificationManager.success(successMsg);
            }
        }
    }).fail(function (response) {
        if (typeof fail === 'function') {
            fail(response);
        }
        if (!hideNotification) {
            notificationManager.error();
        }
    }).always(function(data, textStatus, jqXHR) {
        if (always) {
            always();
        }
    });
}

$(document).ready(function() {
    setDefaultValidation();
    var cookie = new Cookies();

    //set browser locale and timezone
    try {
        var locale = window.navigator.userLanguage || window.navigator.language;
        if (window.moment) {
            moment.locale(locale);
        }
        cookie.setCookie('locale', locale);
        cookie.setCookie('timezone', jstz.determine().name());
    } catch (e){}

    flask_moment_render_all();

    $('form').each(function(){
        validate($(this));
    });

    initCookieData();
    initProductsData();
    initTestMode();
    initNotificationsManager();

    // set class on body if page is iframed
    if (window.self !== window.top) {
        $('body').addClass('in-iframe');
    }

    $('body').on('click', '.loading-button', function() {
        disableLoadingButton($(this));
    });
    function disableLoadingButton(btn) {
        btn.find('.ta,.fa,.glyphicon').hide();
        btn.prepend('<i class="fa fa-refresh fa-spin fa-fw loading-blocker"></i>');
        btn.attr('disabled', 'disabled');
    }

    $('body').on('click', '.submit-loading-button', function(e) {
        e.preventDefault();
        var btn = $(this);

        var form = btn.closest('form');
        var formValid = true;

        if (form.hasClass('invoice-form')) {
            $('.ev-invoice-tabs .tab-pane.active').find('input, select, textarea').each(function(i, e) {
                if (!$(e).valid()) {
                    formValid = false;
                }
            });
        } else {
            formValid = form.valid();
        }
        if (formValid) {
            var btnName = btn.attr('name');
            var btnValue = btn.val();
            if (btnName && btnValue) {
                form.append($('<input type="hidden" value="{0}" name="{1}">'.replace('{0}', btnValue).replace('{1}', btnName)))
            }
            form.submit();
            disableLoadingButton(btn);
            form.find('button, input[type="submit"]').attr('disabled', 'disabled');
        }
    });

    $('body').on('click', '.add-category-to-basket', function() {
        window.location.href = "../private/basket?node_uuid=" + $(this).data('category-id') + '&enter_now=' + 'true';
    });
    $('body').on('click', '.add-table-to-basket', function() {
        window.location.href = "../private/basket?node_uuid=" + $(this).data('table-id') + '&enter_now=' + 'true';
    });
    //
    $('body').on('click', '.process-single-product', function() {
        var productId = $(this).data('productId');
        var productsParams = [];
        var itemCount = parseInt($(this).closest('.prod-button').find('#quantity-'+productId).val()) || 1;
        _.forEach(_.range(itemCount), function(){
            productsParams.push('node_uuid=' + productId);
        });
        var url = '../private/basket?'+ productsParams.join('&');
        window.location.href = url;
    });
});

function resizeContainer(height){
    height = height === undefined ? $('#top-system-panel').height() : height;

    if($('#top-system-panel').length > 0){
        $('#top-system-panel').next().css('margin-top', height);
    }
}

function getContainer(){
    if(!$('#top-system-panel').length){
        var div = document.createElement('div');
        $(div).css('position', 'fixed').css('top', '0').addClass('navbar-fixed-top').attr('id', 'top-system-panel');
        $(div).prependTo($('body'));
    }
    return $('#top-system-panel');
}

function initTestMode(){
    var test_mode = false;
    try{
        test_mode = $('body').data('test-mode');
    }catch(e){return;}
    if (test_mode === true) {
        var container = getContainer();
        var turn_off_test_mod_href = $('body').data('turn-off-test-mod-href');
        var testModePanel = "<nav class='navbar navbar-default' style='margin: 0; background-color: rgba(248, 248, 248, 0.8); background-image: none;'><div class='container-fluid'><div class='navbar-header'>" +
            "<a class='navbar-brand'>TEST MODE</a><a class='btn btn-primary navbar-btn' href='"+turn_off_test_mod_href+"'>Stop testing</a></div></div></nav>";
        $(testModePanel).appendTo(container);
        resizeContainer();
    }
}

function initCookieData(){
    var cookieData = null;
    try{
        cookieData = $('body').data('cookie');
    }catch(e){return;}
    if(typeof cookieData !== 'string'  && !$.isEmptyObject(cookieData)){
        var options = {
            message: cookieData.message,
            acceptText: 'Ok',
            fixed: false,
            element: getContainer(),
            acceptFunction:  function(){resizeContainer($('#top-system-panel').height() - $('#cookie-bar').height())},
            declineFunction: function(){resizeContainer($('#top-system-panel').height() - $('#cookie-bar').height())}
        };
        if(cookieData.policy_url){
            options['policyButton'] = true;
            options['policyText'] = 'Read more';
            options['policyURL'] = cookieData.policy_url;
            options['zindex'] = 9999;
        }
        $.cookieBar(options);
        resizeContainer($('#top-system-panel').height());
    }
}

function initProductsData(){
    var products = $('[data-product-container-id]');
    try{
        var productsData = $('body').data('products');
        $.each(products, function( index, product ){
            var productUUID = $(product).attr('data-product-container-id');
            var productData = $(productsData).filter(function(index,val){return productUUID === val.node_id;});
            if(productData.length > 0){
                if(productData[0].status !== 'Available' && productData[0].status !== 'Inactive'){
                    $(product).hide();
                    // $(product).addClass('class-for-unavailable-products);
                }
            }else{
                $(product).hide();
                // $(product).addClass('class-for-unavailable-products);
            }
        });

    }catch(e){
        return;
    }
}

function flask_moment_render(elem) {
    var value = $(elem).data('timestamp')
    var format = $(elem).data('format')
    $(elem).text(moment(value).format(format));
    $(elem).removeClass('flask-moment').show();
}

function flask_moment_render_all() {
    $('.flask-moment').each(function() {
        flask_moment_render(this);
        if ($(this).data('refresh')) {
            (function(elem, interval) { setInterval(function() { flask_moment_render(elem) }, interval); })(this, $(this).data('refresh'));
        }
    })
}

function initFormControls(form) {
    bindFormValidation(form);

    form.find(".file-upload, .image-upload").each(function(index, elem){
        initFileUploaders(index, elem);
    });

    initDatePickers();
    initDateTimePickers();
    initTimePickers();

    flask_moment_render_all();
}

function parseObject(injection_string){
    var data = null;
    try{
        data = JSON.parse(injection_string)
    }catch(e){
        return null;
    }
    return data;
}

function validate(form){
    var rules = {};
    var messages = {};
    form.find('input, textarea, select').each(function() {
        var elementRules = applyRules($(this));
        rules[this.name] = elementRules[0];
        messages[this.name] = elementRules[1];
    });

    form.validate({
        rules: rules,
        messages: messages,
        ignore: '.note-editor, .note-editable, .note-codable, .note-input, :hidden',
        onkeyup: function(element) {$(element).valid();},
        onfocusout: function(element) {$(element).valid();},
        errorPlacement: function(error, element) {
            var placement = $(element).closest('div.form-group');
            if (placement) {
                $(placement).append(error)
            } else {
                error.insertAfter(element);
            }
        }
    });
}

function applyRules(element){
    var elementRules = {};
    var elementMessages = {};
    if(element.prop('required')){
        elementRules['required'] = true;
        elementMessages['required'] = 'This field is required';
        elementRules['normalizer'] = function (value) {
            // Using the normalizer to trim the value of the element before validating it
            return $.trim(value);
        };
    }
    var validators = element.attr('validators');
    if(typeof validators !== 'undefined'){
        validators = validators.split(',');
        for(var i in validators){
            elementRules[validators[i]] = true;
        }
    }
    return [elementRules, elementMessages];
}
/*
* Reset validation Rules for a given form field
* Pass formField as JQuery element
* */
function addRulesToFormField(formField){
    var elementRules = applyRules(formField);
    var rules = elementRules[0];
    rules['messages'] = elementRules[1];
    formField.rules('add', rules);
}

function bindFormValidation(form){
    form.validate({
        ignore: '.note-editor, .note-editable, .note-codable, .note-input, :hidden'
    });
    form.find('input, select, textarea').each(function(){
        var elementRules = applyRules($(this));
        var rules = elementRules[0];
        rules['messages'] = elementRules[1];
        $(this).rules('add', rules);
    });
}

function decode_flask_cookie(val) {
    if (val[0] !== '\"') {
        return val;  // not encoded
    }

    val = val.slice(1, -1).replace(/\\"/g, '"');
    val = val.replace(/\\(\d{3})/g, function(match, octal) {
        return String.fromCharCode(parseInt(octal, 8));
    });
    return val.replace(/\\\\/g, '\\');
}

function Cookies() {
    this.getCookie = function (name) {
        var matches = document.cookie.match(new RegExp(
            "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
        ));
        var data = matches ? matches[1] : null;
        if (data) {

            return JSON.parse(decode_flask_cookie(data));
        } else {
            return undefined;
        }
    };

    this.setCookie = function (name, value, options) {
        options = options || {};

        var expires = options.expires;

        if (typeof expires == "number" && expires) {
            var d = new Date();
            d.setTime(d.getTime() + expires * 1000);
            expires = options.expires = d;
        }
        if (expires && expires.toUTCString) {
            options.expires = expires.toUTCString();
        }

        var updatedCookie = name + "=" + JSON.stringify(value);
        for (var propName in options) {
            updatedCookie += "; " + propName;
            var propValue = options[propName];
            if (propValue !== true) {
                updatedCookie += "=" + propValue;
            }
        }

        document.cookie = updatedCookie;
    };

    this.deleteCookie = function (name) {
        this.setCookie(name, null, {
            path: '/' + window.location.pathname.split('/')[1],
            expires: -1
        })
    }
}

function setDefaultValidation() {
    /**
     * Set Default Validation for jQuery-validate plugin
     */
    $.validator.setDefaults({
        ignore: '.note-editor, .note-editable, .note-codable, .note-input, :hidden',
        errorPlacement: function(error, element) {
            var placement = $(element).closest('div.form-group');
            if (placement) {
                $(placement).append(error)
            } else {
                error.insertAfter(element);
            }
        }
    });
}

function initNotificationsManager() {
    var notifications = (function () {
        var self = this;
        self.baseNotificationHtml = '<div class="notification-alert alert alert-<% type %> alert-dismissible" role="alert">' +
            '<button type="button" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>' +
            '<% message %>' +
            '</div>';

        self.init = function () {
            $('<div class="notification-container"></div>').appendTo($('body'));
        };

        self.showNotification = function (message, type) {
            var notificationHtml = self.baseNotificationHtml.replace('<% message %>', message).replace('<% type %>', type);
            var alert = $(notificationHtml);
            alert.appendTo($('.notification-container'));
            setTimeout(function () {
                alert.fadeOut(400, function () {
                    alert.remove();
                });
            }, 6000);
        };

        self.success = function (message) {
            self.showNotification(message ? message : 'Success!', 'success');
        };

        self.error = function (message) {
            self.showNotification(message ? message : 'Error', 'danger');
        };

        self.init();
    });

    notificationManager = new notifications();
}

$(function() {
    // Source - https://jqueryui.com/selectmenu/#custom_render
    $.widget('custom.iconselectmenu', $.ui.selectmenu, {
      _renderItem: function( ul, item ) {
        var li = $('<li>'),
          wrapper = $('<div>', { text: item.label } );

        if ( item.disabled ) {
          li.addClass('ui-state-disabled');
        }

        var image = item.element.attr('data-image') || '';

        $('<span>', {
          'style': 'background-image: url("' + image + '");',
          'class': "ui-icon " + (item.element.attr('data-class') || '')
        })
          .appendTo(wrapper);

        return li.append(wrapper).appendTo(ul);
      }
    });
});
/*
    Class to handle conditional form elements based on the value of a condition source field
    Fields are defined using the: data-field-label="slug-for-label" attribute defined on the form labels
    EXAMPLE CONFIG:
    var conditional_config = [{
        'form_selector': '.personal-details-form', // '#basket-root .product-row' -- should be jquery ready selector for a container for the form
        'condition_source': {
            'slug': 'are-you-registering-as-a',
            'type': 'select', // form field type (supports 'select' and 'radio' and 'checkbox')
            'set_null_index': 1, // set value to '' of the option at this zero based index
            'radio_name': 'ctrl_713987' // if using radio - name for radio group must be provided
            'checkbox_value': ['3015856'] - value="3015856" from checkbox
        },
        'condition_for_value': {
            'Sole trader or other partnership ': {
                'show': ['soletrader', 'common_fields'],
                'hide': ['corporate']
            },
            'Corporate company, Scottish Partnership, LLP or Government body ': {
                'show': ['soletrader', 'common_fields'],
                'hide': ['corporate']
            },
            'ELSE': {
                'show': [],
                'hide': ['corporate', 'soletrader', 'common_fields']
            }
        },
        'condition_fields': {
            'soletrader': ['data-protection-sole-trader', 'from-incisive-media', 'for-relevant-third-party-information'],
            'corporate': ['data-protection-corporate'],
            'common_fields': ['privacy-and-t-c']
        },
    }];
    EXAMPLE USAGE:
    var formConditions = [];
    _.forEach(conditional_config, function(condition, idx){
        // construct the condition handler if the form is present
        var conditionContainer = $(condition.form_selector)
        if (conditionContainer.length){
            conditionContainer.each(function(sid){
                formConditions[idx+'-'+sid] = new EvessioFormConditionManager(condition, this);
            })
        }
    });
*/
var EvessioFormConditionManager = (function(conditionConfig, instance) {
    var self = this;
    self.formSelector = $(instance); //
    self.conf = conditionConfig;

    self.conditionSourceField = self.formSelector.find('label[data-field-label="'+ self.conf.condition_source.slug +'"]');
    // Check if the condition source exists on this form
    if (self.conditionSourceField.length === 0){
        return false;
    }

    self.conditionObjects = {}; // jquery objects referenced by condition fields
    self.init = function(){
        if (self.conf.condition_source.type === 'select') {
            self.conditionSelector = self.conditionSourceField.parent().find(self.conf.condition_source.type);

            // unset given index of selector e.g. to set a value of a drop dow to '' for first option e.g. "Choose one..."
            // Note: first option may actually be index 1 as there is a hidden option injected at position 0
            if (self.conf.condition_source.set_null_index){
                self.conditionSelector.find('option').eq(self.conf.condition_source.set_null_index).val('');
            }
        }
        else if (self.conf.condition_source.type === 'radio') {
            self.conditionSelector = self.conditionSourceField.parent().find('input[name='+self.conf.condition_source.radio_name+']');

        }
        else if (self.conf.condition_source.type === 'checkbox') {
            var srcVal = self.conf.condition_source.checkbox_value;
            if (Array.isArray(srcVal)){
                var multiSelectedSrc = srcVal.map(function(val){
                    return 'input[value="'+val+'"]';
                });
                var multiSelected = multiSelectedSrc.join(', ')
                self.conditionSelector = self.conditionSourceField.parent().find(multiSelected);
            }
            else {
                self.conditionSelector = self.conditionSourceField.parent().find('input[value="'+srcVal+'"]');
            }
        }

        self.conditionSelector.on('change', self.onChangeHandler);

        _.forEach(_.keys(self.conf.condition_fields), function(groupName){
            // handle required conditional fields
            _.forEach(_.keys(self.conf.condition_fields[groupName]), function(idx){
                var fieldName = self.conf.condition_fields[groupName][idx];
                if (fieldName.substring(0,1) === "*") {
                    var realLabel = fieldName.substring(1);
                    elem = self.formSelector.find('label[data-field-label="' + realLabel + '"]');
                    elem.addClass("required");
                    elem.parent().addClass("required");
                    if (elem.parent().hasClass('ev-ff-replicatorfield')) {
                        var replicator = elem.siblings('.credits-form-container').find('textarea');
                        replicator.attr("required", "required");
                    } else {
                        elem.parent().find('input, select, textarea').each(function(){
                            var thisInput = $(this);
                            // exclude fineuploader shadow inputs
                            if (!thisInput.hasClass('old_value') && !thisInput.parent('dialogue') ){
                                thisInput.attr("required", "required");
                            }
                        });
                    }
                    self.conf.condition_fields[groupName][idx] = realLabel;
                }
            });
            /*if (self.conf.condition_fields[groupName][0].substring(0,1) == "*") {
                var realLabel = self.conf.condition_fields[groupName][0].substring(1);
                elem = $('label[data-field-label="' + realLabel + '"]');
                elem.addClass("required");
                elem.parent().addClass("required");
                elem.parent().find('input, select, textarea').each(function(){
                    $(this).attr("required", "required");
                });
                self.conf.condition_fields[groupName][0] = realLabel;
            }*/
            // build concatenated jquery selector for all fields via their data attribute
            var fieldSelector = 'label[data-field-label="' + self.conf.condition_fields[groupName].join('"], label[data-field-label="') + '"]';
            self.conditionObjects[groupName] = self.formSelector.find(fieldSelector);
            self._init_required_fields(self.conditionObjects[groupName]);
        });
        self.hideAll();

        // trigger initially selected items
        self.onChangeHandler();
    };
    // hide all objects in the provided condition groups
    self.hideAll = function(){
        _.forEach(_.keys(self.conditionObjects), function(groupName){
            self._toggle_group(groupName, 'hide');
        });
    };

    // show/hide single group based on action
    self._toggle_group = function(groupName, action){
        self.conditionObjects[groupName].each(function(){
            if (action === 'show'){
                self._add_required(this);
                $(this).parent().show();
            }
            else {
                self._remove_required(this);
                $(this).parent().hide();
            }
        });
    };

    /*  remove the required attribute from a hidden field
        - store it in a data attr
        - remove vaidation rules
        - trigger change to reset counters
    */
    //var excluded
    self._remove_required = function(label){
        var thisLabel = $(label);

        if (thisLabel.hasClass('required')){

            thisLabel.attr('data-field-is-required', 'true');

            thisLabel.removeClass('required');
            thisLabel.parent().removeClass('required');

            thisLabel.parent().find('input, select, textarea').each(function(){
                var thisInput = $(this);
                if (thisInput.prop('required')){
                    thisInput.removeAttr('required');
                    thisInput.attr('data-field-is-required', 'true');
                    thisInput.rules('remove');
                    applyRules(thisInput);
                }
            });
        }
    };

    /* add required fields back to hidden fields which need them and reset the count and validator */
    self._add_required = function(label){
        var thisLabel = $(label);

        if (thisLabel.data('field-is-required') === true){

            thisLabel.addClass('required');
            thisLabel.parent().addClass('required');

            thisLabel.parent().find('input, select, textarea').each(function(){

                var thisInput = $(this);
                if (thisInput.data('field-is-required') === true){

                    thisInput.attr('required', 'true');
                    addRulesToFormField(thisInput);
                }
            });
        }
    };

    self._init_required_fields = function(groupFields){
        _.forEach(groupFields, function(label){
            self._remove_required(label);
        });
    };

    // update all fields in a group of fields by showing o hiding them
    self.toggleFields = function(fieldGroupNames, action){
        _.forEach(fieldGroupNames, function(groupName){
            self._toggle_group(groupName, action);
        });
    };

    // fuction to handle changes to the condition seletor form filed
    // e.g. when the dropdown select is changed
    self.onChangeHandler = function(){
        var selectedOption;
        var element = self.conditionSourceField.parent();
        if (self.conf.condition_source.type === 'select') {
            selectedOption = element.find('option:selected').text();
        }
        else if (self.conf.condition_source.type === 'radio') {
            selectedOption = element.find('input[name='+self.conf.condition_source.radio_name+']:checked').parent().text();
        }
        else if (self.conf.condition_source.type === 'checkbox') {
            var srcVal = self.conf.condition_source.checkbox_value;
            if (Array.isArray(srcVal)){
                // if we have multiple src values, just get the last
                srcVal.forEach(function(val){
                    var isSelected = element.find('input[value='+val+']:checked').val();
                    if (isSelected){
                        selectedOption = isSelected;
                    }
                });
            }
            else {
                selectedOption = element.find('input[value='+srcVal+']:checked').val();
            }
            if (selectedOption){
                selectedOption = 'ANY_CHECKED';
            }
        }

        var condition = self.conf.condition_for_value[selectedOption] || self.conf.condition_for_value['ELSE'];
        self.toggleFields(condition['hide'], 'hide');
        self.toggleFields(condition['show'], 'show');
    };

    self.init();
});

function evessioCreateVideoNode(url, width, height) {
    // video url patterns(youtube, instagram, vimeo, dailymotion, youku, mp4, ogg, webm)
    var ytRegExp = /^(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/;
    var ytMatch = url.match(ytRegExp);
    var ytWidth = width || '640';
    var ytHeight = height || '360';

    var igRegExp = /(?:www\.|\/\/)instagram\.com\/p\/(.[a-zA-Z0-9_-]*)/;
    var igMatch = url.match(igRegExp);
    var igWidth = width || '612';
    var igHeight = height || '710';

    var vRegExp = /\/\/vine\.co\/v\/([a-zA-Z0-9]+)/;
    var vMatch = url.match(vRegExp);
    var vWidth = width || '600';
    var vHeight = height || '600';

    var vimRegExp = /\/\/(player\.)?vimeo\.com\/([a-z]*\/)*([0-9]{6,11})[?]?.*/;
    var vimMatch = url.match(vimRegExp);
    var vimWidth = width || '640';
    var vimHeight = height || '360';

    var dmRegExp = /.+dailymotion.com\/(video|hub)\/([^_]+)[^#]*(#video=([^_&]+))?/;
    var dmMatch = url.match(dmRegExp);
    var dmWidth = width || '640';
    var dmHeight = height || '360';

    var youkuRegExp = /\/\/v\.youku\.com\/v_show\/id_(\w+)=*\.html/;
    var youkuMatch = url.match(youkuRegExp);
    var youkuWidth = width || '510';
    var youkuHeight = height || '498';

    var mp4RegExp = /^.+.(mp4|m4v)$/;
    var mp4Match = url.match(mp4RegExp);

    var oggRegExp = /^.+.(ogg|ogv)$/;
    var oggMatch = url.match(oggRegExp);

    var webmRegExp = /^.+.(webm)$/;
    var webmMatch = url.match(webmRegExp);

    var mp4_ogg_webmWidth = width || '640';
    var mp4_ogg_webmHeight = height || '360';

    var $video;
    if (ytMatch && ytMatch[1].length === 11) {
        var youtubeId = ytMatch[1];
        $video = $('<iframe>')
            .attr('frameborder', 0)
            .attr('src', '//www.youtube.com/embed/' + youtubeId)
            .attr('width', ytWidth)
            .attr('height', ytHeight);
    } else if (igMatch && igMatch[0].length) {
        $video = $('<iframe>')
            .attr('frameborder', 0)
            .attr('src', 'https://instagram.com/p/' + igMatch[1] + '/embed/')
            .attr('width', igWidth)
            .attr('height', igHeight)
            .attr('scrolling', 'no')
            .attr('allowtransparency', 'true');
    } else if (vMatch && vMatch[0].length) {
        $video = $('<iframe>')
            .attr('frameborder', 0)
            .attr('src', vMatch[0] + '/embed/simple')
            .attr('width', vWidth)
            .attr('height', vHeight)
            .attr('class', 'vine-embed');
    } else if (vimMatch && vimMatch[3].length) {
        $video = $('<iframe webkitallowfullscreen mozallowfullscreen allowfullscreen>')
            .attr('frameborder', 0)
            .attr('src', '//player.vimeo.com/video/' + vimMatch[3])
            .attr('width', vimWidth)
            .attr('height', vimHeight);
    } else if (dmMatch && dmMatch[2].length) {
        $video = $('<iframe>')
            .attr('frameborder', 0)
            .attr('src', '//www.dailymotion.com/embed/video/' + dmMatch[2])
            .attr('width', dmWidth)
            .attr('height', dmHeight);
    } else if (youkuMatch && youkuMatch[1].length) {
        $video = $('<iframe webkitallowfullscreen mozallowfullscreen allowfullscreen>')
            .attr('frameborder', 0)
            .attr('width', youkuWidth)
            .attr('height', youkuHeight)
            .attr('src', '//player.youku.com/embed/' + youkuMatch[1]);
    } else if (mp4Match || oggMatch || webmMatch) {
        $video = $('<video controls>')
            .attr('src', url)
            .attr('width', mp4_ogg_webmWidth)
            .attr('height', mp4_ogg_webmHeight);
    } else {
        // this is not a known video link. Now what, Cat? Now what?
        return false;
    }

    $video.addClass('note-video-clip');
    return $video[0].outerHTML;
}
/**
 * Utilities for docking judge's criteria scoring
 */
var jCookie = new Cookies();
var jCookieName = 'judgingPanel';
function setJudgingToggleStateCookie(state){
    jCookie.setCookie(jCookieName, { 'state': state});
}
function getJudgingToggleStateCookie(){
    var state = jCookie.getCookie(jCookieName);
    if (!state){
        jCookie.setCookie(jCookieName, { 'state': 'pinned'});
        return { 'state': 'pinned'};
    }
    return state;
}
function toggleJudgeScoringPanel(){
    var state = getJudgingToggleStateCookie();
    var toggleState = state.state === 'pinned' ? 'unpinned' : 'pinned';
    setJudgingToggleStateCookie(toggleState);
    $('.ev-awards-entry').toggleClass('pinned', '');
    var modalBgH = (toggleState === 'pinned') ? $( window ).height() : $( document ).height();
    setTimeout(function(){
        $('.modal-backdrop.fade.in').height(modalBgH);
        $('.criteria-panel-ctrl .pin-act').text(toggleState === 'pinned' ? 'Un-pin' : 'Pin');
    }, 400);
}

function pinJudgScoringPanel(){
    $('.ev-awards-entry').addClass('pinned');
    $('.criteria-panel-ctrl .pin-act').text('Un-pin');
}

function initJudgingPanel(){
    $('.criteria-panel-ctrl').css('display', 'block');
    if (getJudgingToggleStateCookie().state === 'pinned'){
        pinJudgScoringPanel();
    }
}

$(document).ready(function(){

    jQuery.validator.addMethod("emailValidation", function (value, element) {
        if (value === "") return true;
        var emailRegex = /^[a-zA-Z0-9_\-+'&\/#]+(\.[a-zA-Z0-9_\-+'&\/#]+)*@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.[a-zA-Z0-9]{2,}$/;
        return emailRegex.test(value);
    }, "Please enter a valid email address.");

    if (window.location.pathname.endsWith('private/products')) {
        // trigger validations for all fields in basket forms
        var validatorClicked = false;
        $('#show-missing-fields').on('click', function(){
            var btn = $(this);
            btn.addClass('disabled');
            btn.find('.fa').removeClass('fa-magic');
            btn.find('.fa').addClass('fa-cog fa-spin');
            if (!validatorClicked){
                validatorClicked = true;
                setTimeout(function(){
                    $('.ev-custom-field-error').remove();

                    $('input, textarea, select').each(function() {
                        $(this).focusout();
                    });
                    $('input.fine-uploader-ctrl[required]').each(function() {
                        var input = $(this);
                        var formGroup = input.closest('div.form-group');

                        if (formGroup.length && $.trim(input.val()).length === 0) {
                            formGroup.append('<label class="error ev-custom-field-error">This field is required</label>');
                        }
                    });
                    $('.vimeo-file-upload').each(function() {
                        var input = $(this).find('input[required]');

                        if (!input.length) return;

                        var formGroup = $(this).closest('div.form-group');

                        if (formGroup.length && $.trim(input.val()).length === 0) {
                            formGroup.append('<label class="error ev-custom-field-error">This field is required</label>');
                        }
                    });
                    $('textarea.summernote[required]').each(function() {
                        var textarea = $(this);
                        var formGroup = textarea.closest('div.form-group');

                        if (!formGroup.length) return;

                        var content = '';

                        try {
                            content = textarea.summernote('code') || '';
                        } catch(e) {
                            content = textarea.val() || '';
                        }

                        var isEmpty = $.trim(content).replace(/<p><br\s*\/?><\/p>/gi, '').replace(/<br\s*\/?>/gi, '').length === 0;

                        if (isEmpty) {
                            formGroup.append('<label class="error ev-custom-field-error">This field is required</label>');
                        }
                    });
                    btn.removeClass('disabled');
                    btn.find('.fa').removeClass('fa-cog fa-spin');
                    btn.find('.fa').addClass('fa-magic');
                    validatorClicked = false;
                    var errors = $('label.error:visible');
                    // scroll to first error if we have one
                    if (errors.length){
                        var target = $(errors[0]).parent();
                        $('html,body').animate({
                            scrollTop: target.offset().top
                        }, 1000);
                    }
                }, 0);
            }
        });
        $(document).on('change', 'input.fine-uploader-ctrl', function() {
            if ($(this).val().length > 0) {
                $(this).closest('div.form-group').find('.ev-custom-field-error').remove();
            }
        });
        $(document).on('change', '.vimeo-file-upload input[required]', function() {
            if ($(this).val().length > 0) {
                $(this).closest('div.form-group').find('.ev-custom-field-error').remove();
            }
        });
        $(document).on('summernote.change', 'textarea.summernote[required]', function(_we, contents) {
            var trimmed = $.trim(contents || '').replace(/<p><br\s*\/?><\/p>/gi, '').replace(/<br\s*\/?>/gi, '');

            if (trimmed.length > 0) {
                $(this).closest('div.form-group').find('.ev-custom-field-error').remove();
            }
        });
    }
});