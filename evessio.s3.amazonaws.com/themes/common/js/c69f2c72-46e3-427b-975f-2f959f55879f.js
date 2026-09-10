// All logic for this type is handles by Multipart Schedule ctype. This ctype is only responsible for html structure preparation;
function switchLanguage(toLang, fromLang){
    if (toLang === fromLang ){ return; }
    var pathArray = window.location.pathname.split( '/' );
    pathArray[pathArray.length - 3] = toLang;
    newPath = pathArray.join("/");
    var newUrl = window.location.protocol + "//" + window.location.host + newPath;
    window.location.href = newUrl;
}
$(document).ready(function(){
    // collect all language switchers on page and watch for changes
    $(".ev-language-select").each(function(){
        var fromLang = $(this).data("activeLanguage");
        
        $(this).change(function(){
            var toLang = $(this).find(":selected").val();
            switchLanguage(toLang, fromLang);
        });
    });
});;
$('.ev-image-panel-single.group-wrapper.ev-image-panel-expand .image-panel-content').each(function() {
    $(this).on('touchstart', function() {
        $(this).toggleClass('hover-effect');
    });
});;
$(document).ready(function() {
    jQuery.validator.addMethod("summernoteValue", function(value, element) {
        var summernoteEmptyValues = ['<p></p>', '<p><br></p>'];
        value = value || '';
        return !element.required || summernoteEmptyValues.indexOf(value.trim()) < 0;
    }, "This field is required");
});;
$(document).ready(function(){
    
    if($('.ev-twitter-feed').length){
        window.twttr = (function(d, s, id) {
          var js, fjs = d.getElementsByTagName(s)[0],
            t = window.twttr || {};
          if (d.getElementById(id)) return t;
          js = d.createElement(s);
          js.id = id;
          js.src = "https://platform.twitter.com/widgets.js";
          fjs.parentNode.insertBefore(js, fjs);
        
          t._e = [];
          t.ready = function(f) {
            t._e.push(f);
          };
          return t;
        }(document, "script", "twitter-wjs"));
    }
    
});
;
/**
 * Hiosocial SSO connector
 */
var hioSocialSSOConector = (function(){
    var self = this;
    self.EXPIRY_HOURS = 8;
    
    /**
     * send message to init the hio widget
     */
    self._postHioToken = function(token){
        window.postMessage({ isJWT: true, token: token }, window.location);
    }
    /**
     * Check the time diff for the token
     */
    self._tokenHasExpired = function(tokenDateString){
        if (!tokenDateString){ return true; }
        var tokenDate = new Date(tokenDateString);
        var dateNow = new Date();
        var diffMs = (dateNow - tokenDate); // milliseconds between dates
        var diffHrs = Math.round(diffMs / 3600000); // hours
        return diffHrs >= self.EXPIRY_HOURS;
    }
    /**
     * Call the API to get a new token if required
     */
    self.getHiosocialToken = function(sUUID, sToken){
        var token = '';
        if (!sUUID){
            // do not continue for un-loggedin users
            console.log("User not logged in cannot use SSO for Hiosocial")
            return;
        }
        var localToken = localStorage.getItem('hovr_j_f_s');
        var localUUID = localStorage.getItem('hovr_j_f_s_uuid');
        var tokenUTCDate = localStorage.getItem('hovr_j_f_s_date');
        var tokenIsStale = self._tokenHasExpired(tokenUTCDate);
        
        // get new token if there is none of if logged-in user changes
        if (!localToken || tokenIsStale || (localUUID !== sUUID)){
            
            // call server to get new token from hiosocial API
            $.ajax({
                 url: "../sso/hiosocial",
                 type: "POST",
                 contentType: "application/json;charset=UTF-8",
                 beforeSend: function (xhr, settings) {
                    var csrftoken = $('meta[name=csrf-token]').attr('content');
                    xhr.setRequestHeader("X-CSRFToken", csrftoken);
                },
                 data: JSON.stringify({
                     'token': sToken,
                     'api_url': 'https://prod-gcf.hiosocial.com/api/v2/integration/seamless-signon'
                }),
                success: function(data, textStatus) {
                    localToken = data.accessToken;
                    localStorage.setItem('hovr_j_f_s', localToken);
                    var isoDateString = new Date().toISOString();
                    localStorage.setItem('hovr_j_f_s_date', isoDateString);
                    localStorage.setItem('hovr_j_f_s_uuid', sUUID); // store current user uuid so we know when to re-get a token
                    self._postHioToken(localToken);
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    console.warn('SSO for Hiosocial not possible:', jqXHR.responseText);
                }
            });
        }
        else if (localToken){
            self._postHioToken(localToken);
        }
    }
});;
$(document).ready(function() {
    $('.gallery-images').on('shown.bs.collapse', function() {
        console.log('show gallery isotope');
        $(this).siblings('.gallery-title-outer').children('.gallery-title').addClass('open');
        $(this).children('.isotope-grid').isotope('layout');
    });
    $('.gallery-images').on('hide.bs.collapse', function() {
        console.log('hide gallery isotope');
        $(this).siblings('.gallery-title-outer').children('.gallery-title').removeClass('open');
    });
});
;

  function initTimePickers(){
    if ( $.isFunction($.fn.datetimepicker) ) {
        $(".timepicker").datetimepicker({
            format: 'LT'
        })
        .on('dp.change', function(e){
            var input = $(this);
        }).change(function(){
            var timeInput = $(this);
            var valid = timeInput.valid();
        });
    }
}

$("document").ready(function(){
    initTimePickers();
});;
$(document).ready(function() {jQuery.validator.addMethod("integerNumber", function(value, element) { return value % 1 === 0; }, "Please enter the correct integer number"); });;
$(document).ready(function() {
    jQuery.validator.addMethod("integerNumber", function(value, element) { return value % 1 === 0; }, "Please enter the correct integer number");
});;
$(document).ready(function() {
jQuery.validator.addMethod("domainValidation", function(v, elem) {
    if (typeof v !== "string") return false;
    if (v === "") return true;

    var parts = v.split(".");
    if (parts.length <= 1) return false;

    var tld = parts.pop();
    var tldRegex = /^[a-zA-Z0-9]+$/gi;

    if (!tldRegex.test(tld)) return false;

    var isValid = parts.every(function(host) {
      var hostRegex = /^(?!:\/\/)([a-zA-Z0-9]+|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9])$/gi;

      return hostRegex.test(host);
    });

    return isValid;
  }, "Please, enter a valid domain");
});;
var AILoading = false;
var useAIFormFieldPrompts = 'yes';
/*
* Grow the textarea height automatically as the text is streamed to it
*/
function auto_grow(element) {
  element.css('height', (element.prop('scrollHeight')) + "px");
}

/*
* Call the AI endpoint with the prvided prompt and stream data to the targetField
*/
function getAIResponse(promptArgs, targetField, button){
    
    var useStreamingResponse = promptArgs.stream || 'true';
    var aiUrl = "../api/ai/chatgpt?question="+JSON.stringify(promptArgs);
    var wordLimit = promptArgs.wordLimit;
    var tCount = 0;
    return new Promise((resolve, reject) => {
        const re = /<br>/gi;
        
        // Streaming
        if (useStreamingResponse === 'true') {
            var source = new EventSource(aiUrl);
            var stream = '';
            
            source.onmessage = function(event){
                if(event.data == "[DONE]"){
                   // finish response
                    source.close();
                    resolve({ state: 'done', wordCount: stream.match(/[ ]/g).length});
                }
                else {
                    // iteratively update response stream
                    var dataNewlines = event.data.replace(re, "\n");
                    if (tCount === 0){
                        dataNewlines = dataNewlines.trim();
                    }
                    targetField.val(targetField.val() + dataNewlines);
                    stream = stream + dataNewlines;
                    targetField.valid();
                    auto_grow(targetField);
                    var streamWords = stream.match(/[ ]/g);
                    var wordCount = streamWords ? streamWords.length : 0;
                    if (wordLimit > 0 && wordCount >= wordLimit) {
                        source.close();
                        resolve({ state: 'truncated', wordCount: wordCount});
                    }
                    tCount++;
                }
            }
            source.onerror = (event, e) => {
              console.log("An error occured");
              source.close();
              resolve({ state: 'error', data: "Undefined error"});
            };
        }
        // await full response
        else {
            $.ajax({
              url: aiUrl,
              type: 'GET',
              success: function (event) {
                var dataNewlines = event.data.replace(re, "\n");
                
                targetField.val(dataNewlines);
                targetField.valid();
                auto_grow(targetField);
                
                var streamWords = dataNewlines.match(/[ ]/g);
                var wordCount = streamWords ? streamWords.length : 0;
                if (wordCount >= wordLimit) {
                    resolve({ state: 'truncated', wordCount: wordCount});
                }
                else {
                    resolve({ state: 'done', wordCount: wordCount});
                }
              },
              error: function (error) {
                resolve({ state: 'error', data: "Undefined error"});
              },
            })
        }
    });
  
}

function setButtonState(button, state){
    if (state === 'loading'){
        button.addClass('disabled');
        button.html('<i class="fa fa-fw fa-spinner fa-spin"></i> calling the AI...');
        AILoading = true;
    }
    else {
        button.removeClass('disabled');
        button.html('<img src="/evessio.s3.eu-west-1.amazonaws.com/admin/img/ChatGPT_logo.svg" style="width: 20px; height: 20px;"> Get AI response</a>');
        AILoading = false;
    }
}
function callAIfor(e, fieldID) {
    e = e || window.event;
    if (AILoading) { return false; }
    
    try {
        var targ = e.target || e.srcElement || e;
        if (targ.nodeType === 3){ targ = targ.parentNode; }
        
        var button = $(targ);
        var containerElement = button.closest('.ev-ff-textarealimitai');
        var containerLabel = containerElement.children('label').first();
        var promptConfig = button.closest('.prompt-config');
        var promptField = promptConfig.find(`#ai_prompt_${fieldID}`);
        var prompt = promptField.val();
        
        if (!prompt.length){
            notificationManager.error("Please provide a prompt for the AI to repond to.");
            return
        }
        
        var wordLimit = promptField.data('maxWords');
        var targetField = promptConfig.siblings('.ai-input-response').find('textarea.word-limit-ai-response');
        if (!targetField.length){
            throw "targetField not found";
        }
    
        setButtonState(button, 'loading');
        targetField.val('');
        // don't trigger validation if we are busy calling AI
        if (!AILoading){
            targetField.valid();
        }
        
        var prodUUID = '';
        var prodName = '';
        var orderUUID = '';
        var prodElement = promptConfig.closest('.product');
        
        
        var promptArgs = {
            label: containerLabel.data('fieldLabel'),
            prompt: prompt, 
            wordLimit: wordLimit,
            stream: 'true' // 'true' for streamed AI response, 'false' for await full response
        }
        
        // add product info if we have it
        if (prodElement.length){
            promptArgs.prodUUID = prodElement.data('productUuid');
            promptArgs.prodName = prodElement.data('productName');
            promptArgs.orderUUID = prodElement.data('orderUuid');
        }
        
        // call AI service with prompt and args based on source context
        getAIResponse(promptArgs, targetField, button)
            .then(function (message){
                setButtonState(button, 'done');
                targetField.focus();
                targetField.blur();
                if ( wordLimit > 0 && message.wordCount > wordLimit || message.state === 'truncated'){
                    notificationManager.error("Word limit exceeded, content truncated");
                }
                else if (message.state === 'error'){
                    notificationManager.error("An error occured, please try again");
                }
            })
            .catch((error) => {
                setButtonState(button, 'done');
                console.error(error);
                notificationManager.error("An error occured:" + error);
            });
    }
    catch(error) {
      setButtonState(button, 'done');
      notificationManager.error("Sorry, an error occured");
      console.error(error);
    }
}

function setAllAIPromtsAndPanels(){
    
    $('.ev-ai-text').each(function(){
        var element = $(this).find('input[type=radio][name^=use_ai]');
        if (useAIFormFieldPrompts === 'yes') {
            $('#use_ai_yes').prop('checked', true);
        } 
        else if (useAIFormFieldPrompts === 'no') {
             $('#use_ai_no').prop('checked', true);
        }
        
        var promptState = useAIFormFieldPrompts === 'yes' ? 'show' : 'hide';
        toggleAIPrompt(element, promptState);
    
        element.change(function() {
            var selectedValue = $(this).val();
            sessionStorage.setItem('evessio-use-ai-prompts', selectedValue);
        });
    })
    
}
/* Show / Hide prompt panels for AI */
function toggleAIPrompt(element, state){
    $(element).each(function(){
        var element = $(this);
        if (state === 'yes'){
            element.show();
        }
        else {
            element.hide();
        }
    });
}
/* Set all yes/no toggles for AI */
function toggleAIYesNo(yesnostate){
    
    $('.textarea-ai-toggle').each(function(){
        var element = $(this);
        if (yesnostate === 'yes') {
          $(".textarea-ai-toggle.yes").each(function(){ $(this).prop('checked', true); });
        } 
        else if (yesnostate === 'no') {
          $(".textarea-ai-toggle.no").each(function(){ $(this).prop('checked', true); });
        }
        // set element triggers on change
        element.change(function() {
            var selectedValue = $(this).val();
            toggleAIYesNo(selectedValue);
            sessionStorage.setItem('evessio-use-ai-prompts', selectedValue);
        });
    });
    toggleAIPrompt('.ai_prompt_panel', yesnostate);
}

$(document).on('afterProductAdd', function(params){
    //console.log('GOT: afterProductAdd');
	toggleAIYesNo(useAIFormFieldPrompts);
});
$(document).ready(function(){
    
    var scripts = $("script[src]").filter(function(){
        var scriptElem = $(this);
        return scriptElem.attr('src').includes('/customer/');
    });
   
    // check if prefs in sessionstore
    if (sessionStorage.getItem('evessio-use-ai-prompts')) {
        useAIFormFieldPrompts = sessionStorage.getItem('evessio-use-ai-prompts');
    }
    
    toggleAIYesNo(useAIFormFieldPrompts);

    /* check for frontend profile context, show prompt if not read-only */
    setTimeout(function(){
        $('.profile-section .profile-view .ev-ff-textarealimitai .ai-input-response .form-control.word-limit-ai').each(function(){
           var aiField = $(this);
           if (!aiField.prop('readOnly')){
               aiField.closest('.ev-ai-text').find('.prompt-config').show();
           }
        });
    }, 100);
    
    
    jQuery.validator.addMethod('wordLimitAI', function(value, element) {
        element = $(element);
        var wordLimit = parseInt(element.parent().find('span.word-left-ai').html());
        
        var words = 0;
        if(element[0].value.match(/[ ]/g) !== null){
            words = element[0].value.match(/[ ]/g).length;
        }
        if (words > wordLimit) {
            // Split the string on first 200 words and rejoin on spaces
            var trimmed = $(element).val().split(/[ ]/).slice(0, wordLimit).join(" ");
            // Add a space at the end to keep new typing making new words
            $(element).val(trimmed);
            // add error class
            if (!$(element[0]).hasClass("limit-exceeded")) {
                $(element[0]).addClass("limit-exceeded");
            }
            $(element[0]).focus();
            // notify user
            //var label = element.parent().find('label.control-label').text();
            notificationManager.error("Word limit exceeded, content truncated");
        } else if (words <= wordLimit) {
            element.parent().find('span.word-used-ai').text(words);
            // remove error class
            if ($(element[0]).hasClass("limit-exceeded")) {
                $(element[0]).removeClass("limit-exceeded");
            }
        } else {
            element.parent().find('span.word-used-ai').text(words);
        }
        return true;
    });

    $('textarea.word-limit-ai').each(function(){
        var element = $(this);
        if(element[0].value.match(/\S+/g) !== null){
            var wordList = element[0].value.match(/[ ]/g);
            words = wordList ? wordList.length : 0;
            element.parent().find('span.word-used-ai').text(words);
        }
    });

});;
let addressLines = ['addressline1', 'addressline2', 'addressline3'];
let nonLines = ['posttown','county', 'country', 'postcode'];
let fields = nonLines.concat(addressLines); // all possible fields
let fieldsLength = nonLines.length;

function addressFieldsShowHide(action, config) {
    for (let i = 0; i < fields.length; i++) {
        let field_selector = config[fields[i]];
        if (fields[i] === 'country'){
            field_selector = 'country';
        }
        if(typeof field_selector !== 'undefined' && field_selector !== ''){
            var formFieldBlock = $(`label[data-field-label="${field_selector}"]`).parent();
            if (action === 'show'){
                formFieldBlock.show();
            }
            else {
                formFieldBlock.hide();
            }
        }
    }
    if (action === 'hide'){
        $('.btn.submit-loading-button').prop('disabled', true);
    }
    else {
        $('.btn.submit-loading-button').prop('disabled', false);
    }

}

$(document).ready(function(){

    var useLookupOptionTextValue = 'use lookup'; //'enter manually';

    var updateFieldsView = function(savedAddress, addressType, config){
        //console.log('savedLookup', savedAddress !== '', addressType, config);
        if ((!savedAddress && !addressType) || (!savedAddress && addressType.toLowerCase() == 'use lookup')) {
            addressFieldsShowHide('hide', config);
        }
        else if (!savedAddress && addressType.toLowerCase() !== useLookupOptionTextValue) {
            addressFieldsShowHide('show', config);
        }
    };
    //console.log('.ev-address-lookup', $('.ev-address-lookup').length);
    $('.ev-address-lookup').each(function(){
        var elem = $(this);
        var eventUUID = elem.data('eventuuid');
        var eventCountry = elem.data('eventcountry');
        var countrySelect = elem.find('#txt_country');
        var lookupId = elem.find('input').first().attr("id");

        if (eventCountry){
            countrySelect.val(eventCountry);
        }

        var pc = initPostCoderSearch(lookupId, elem);
        //<< init setup
        var inFormPart = elem.parent().hasClass('form-part-field');

        //>> fields behaviour
        var savedLookup = $('#'+lookupId).val();
        var addressTypeElem = elem.parent().siblings(".ev-field-your-address");
        var addressTypeSelector = 'input:radio';

        var addressTypeValue = addressTypeElem.find(`${addressTypeSelector}:checked`).parent().text();

        var addressTypeValueRadio = addressTypeElem.find(addressTypeSelector).on('click', function(){
            addressTypeValue = $(this).parent().text();
            updateFieldsView(savedLookup, addressTypeValue, pc.config);
            if (addressTypeValue){
                elem.show();
            }
        });
        //console.log('inFormPart', inFormPart);
        //console.log('addressTypeElem.length', addressTypeElem.length);
        //console.log('addressTypeValue', addressTypeValue);

        if (!inFormPart){
            updateFieldsView(savedLookup, addressTypeValue, pc.config);
            if (!addressTypeValue && !savedLookup){
                elem.hide();
            }

            // pre select 'Use lookup' for new, unfilled prefs forms
            if (addressTypeElem.length && !addressTypeValue){
                var lookupRadioInput = addressTypeElem.find('.radio.form-property-pill label').filter(function() {
                    return $(this).text().trim().toLowerCase() === useLookupOptionTextValue;
                });
                var useLookupRadio = lookupRadioInput.find('input[type="radio"]');
                useLookupRadio.prop('checked', true);
                useLookupRadio.click();
            }

        }
        else {
            elem.show();
        }

    });
});


class PostcoderAddress{

    constructor(config, parentElement) {
        this.config = config;
        this.parentElement = parentElement[0];
        this.jqParent = parentElement;
        this.init()
    }

    init = () => {

        this.endpoint = 'https://ws.postcoder.com/pcw/' + this.config.apikey + '/address/'
        this.addresses = {}

        this.searchbutton = this.parentElement.querySelector(this.config.searchbutton);
        this.searchterminput = this.parentElement.querySelector(this.config.searchterm);
        this.lookupfield = this.parentElement.querySelector(this.config.lookupfield);


        //hide the no result message
        this.noresultmessage = this.parentElement.querySelector(this.config.noresultmessage);
        this.noresultmessage.style.display = 'none';

        // no country
        this.nocountrymessage = this.parentElement.querySelector(this.config.nocountrymessage);
        this.nocountrymessage.style.display = 'none';

        // create an empty select and place it hidden in the page
        this.select = document.createElement('select');
        this.select.classList.add("form-control");
        this.select.style.display = 'none'
        this.parentElement.querySelector(this.config.addressselectioncontainer).appendChild(this.select)

        // create and append the top 'select an address' option.
        let option = document.createElement('option')
        option.text = 'Select an address'
        this.select.appendChild(option)

        // add select change event listener to the dropdown
        this.select.addEventListener('change', this.handleSelectChange )

        // add click event listener to the search button, to call the search function
        this.searchbutton.addEventListener('click', this.search)

        // add 'enter' event listener to the search input, to call the search function
        this.searchterminput.addEventListener('keyup', event =>{
            if (event.keyCode === 13) {
                event.preventDefault()
                this.search()
            }
        })

        // determine the number of addresslines required
        this.addresslines = 0
        for (let i = 1; i <= 4; i++) {
            if( this.config['addressline'+i] !== ''){
                this.addresslines ++
            }
        }

    }

    handleSelectChange = event => {

        // check to see if this selection was to load the next page of results
        if( this.select.value.charAt(0) === 'p'){

            // search the next page of results
            let page = this.select.value.substring(1)
            this.search(event, page)

        }else{

            this.selectAddress( this.select.value )

        }
    }

    search = (event, page = 0) => {

        let searchterm = encodeURIComponent(this.searchterminput.value);
        //console.log('SEARCH =>', searchterm);

        //hide the no result message
        this.noresultmessage.style.display = 'none';
        this.nocountrymessage.style.display = 'none';

        // hide the select
        this.select.style.display = 'none'

        //determine the country
        if(typeof this.config.countrycode !== 'undefined' && this.config.countrycode !== ''){
            // defined in config
            var country = this.config.countrycode
        }
        else {
            // get from dropdown
            //console.log('this.config', this.config);
            var country = this.parentElement.querySelector(this.config.country).value
        }

        // if page 0, remove any previous options
        if(page === 0){
            while (this.select.options.length > 1) {
                this.select.remove(1)
            }
        }else{
            // remove the bottom 'next page' option
            this.select.remove(this.select.options.length - 1)
        }
        //var identifier = '&identifier='+this.config.eventUUID;
        var identifier = '&identifier='+this.config.customerSlug;
        // fetch the json formatted result from Postcoder and pass it to processResult
        //&exclude=organisation,country
        //&addtags=country,countrycode
        fetch(this.endpoint + country + '/' + searchterm + '?lines='+this.addresslines + identifier + '&exclude=organisation&addtags=latitude,longitude&page=' + page)
            .then( response => {
                if (!response.ok) {
                    throw response
                }
                return response.json()
            })
            .then( json => {
                this.processResult(json)
            })
            .catch( err => {

                if(typeof err.text === 'function'){
                    err.text().then( errorMessage => {
                        console.log('Postcoder request error ' + err.status + ' : ' + errorMessage)
                        this.nocountrymessage.style.display = 'block';
                        this.lookupfield.value = JSON.stringify({});
                    })
                }else{
                    console.log(err)
                }
            })
    }

    processResult = addresses =>{

        this.addresses = addresses

        //if zero results, ask for manual address entry
        if( addresses.length === 0 ){

            //show the no result message
            this.noresultmessage.style.display = 'block'

        }
        // if one result, populate the form
        else if(addresses.length === 1){

            this.selectAddress(0)

        }
        // multiple addresses, show drop down to select from
        else{

            // create and append the address options, using the summaryline of the returned addresses
            for (let i = 0; i < addresses.length; i++) {
                let option = document.createElement('option')
                option.value = i
                option.text = addresses[i].summaryline
                this.select.appendChild(option)
            }

            // if there are morevalues, add paging
            if(this.addresses[this.addresses.length - 1]['morevalues'] === 'true'){

                // add a 'load next page' option
                let option = document.createElement('option')
                option.value = 'p' + this.addresses[this.addresses.length - 1]['nextpage']

                // last address contains total number of results, show the user how many are remaining
                let remainingresults = this.addresses[this.addresses.length - 1]['totalresults'] - this.select.options.length + 1

                option.text = 'Load more results, ' + remainingresults + ' of ' + this.addresses[this.addresses.length - 1]['totalresults'] + ' remaining'
                this.select.appendChild(option)

            }

            // ensure the select is visible
            this.select.style.display = 'block'

        }
    }

    selectAddress = i =>{

        // get the selected address
        var ctry = this.parentElement.querySelector('#txt_country');
        var countryCode = this.parentElement.querySelector(this.config.country).value;

        let address = this.addresses[i]

        // handle using variable address lines by country
        // addressLines may be populated to varying degrees
        let lineValuesCount = 0;
        // see how many address line values are present in the result
        addressLines.forEach(function(name){
            if (typeof address[name] !== 'undefined' && address[name] !== ''){
                lineValuesCount++;
            }
        })
        // adjust the number of fields to use
        if (countryCode === 'US'){
            fieldsLength += (lineValuesCount-2);
        }
        else if (countryCode === 'GB'){
            fieldsLength += lineValuesCount;
        }
        else {
            fieldsLength += (lineValuesCount-1);
        }
        //console.log(`CC: ${countryCode} // lineValuesCount: ${lineValuesCount} // fieldsLength: ${fieldsLength}`);

        // reset all form field values
        for (let i = 0; i < fields.length; i++) {
            let field_selector = this.config[fields[i]];
            $(`label[data-field-label="${field_selector}"]`).siblings('input').val('');
        }

        address['country'] = ctry.options[ctry.selectedIndex].text;
        address['countrycode'] = countryCode;

        var formParent = this.jqParent.closest('form');
        var isProductForm = this.jqParent.closest('div.product').length > 0;
        //populate the address form trimming fields based on country and returned data
        for (let i = 0; i < fieldsLength; i++) {
            let field_selector = this.config[fields[i]];

            if(typeof field_selector !== 'undefined' && field_selector !== ''){
                if ( field_selector === '#txt_country'){ // add exception for country as it is in the original lookup dropdown
                    field_selector = 'country';
                }
                // populate only fields from current lookup
                //let formField = formParent.find(`label[data-field-label="${field_selector}"]`).siblings('input');

                // populate all lookup fields on all forms e.g. if there are muliple tickets in the basket,
                // all fields will get the same address
                let formField = $(`label[data-field-label="${field_selector}"]`).siblings('input');

                let val = (typeof address[fields[i]] !== 'undefined') ? address[fields[i]] : '';
                if (address['state'] !== 'undefined'){
                    address['county'] = address['state'];
                }
                if (formField){
                    formField.val(val);
                }
            }
        }
        if (isProductForm){
            $('.ev-ff-addresslookup').each(function(){
                $(this).hide();
            })
        }

        this.lookupfield.value = JSON.stringify(address);
        addressFieldsShowHide('show', this.config);
        //console.log('ADDRESS', address)

    }

}
;
$(document).ready(function(){
    $(document).on('change', '.form-title-select', function(){
        var select = $(this);
        var container = select.parents('.title-field-group');
        var otherTxt = container.find('input').first();
        var savedVal = otherTxt.val();
        
        var errorElement = $('#' + select.data('other-id') + '-error');
        
        if (select.val() === 'Other'){
            otherTxt.css('visibility', 'visible');
        }
        else {
            otherTxt.css('visibility', 'hidden');
            otherTxt.val($(this).val());
            // trigger change to cause validation on outer form to enable continue button
            setTimeout(function(){
                otherTxt.trigger("change");
            },100);
            if (errorElement) {
                errorElement.remove();
            }
            
        }
    });
    
});;
$(document).ready(function() {
    var allTimers = [];
    
    function tickersInit(){
        for (var i=0; i < allTimers.length; i++) {
            clearInterval(allTimers[i]);
        }
        
        $('.style-ticker').each(function(index) {
            var tickerElem = $(this);
            var heightFromBlock = null;

            if ( tickerElem.hasClass('height-from-block') ){
                heightFromBlock = 40; //tickerElem.parent().outerHeight();
            }
            
            // styles = roll|fade|slide
            var effect = tickerElem.data('ticker-style') || 'roll';
            var size = tickerElem.data('ticker-font-size') || 18;
            // set sizing
            var lh = heightFromBlock ? heightFromBlock : size + Math.round(size*0.5);
            
            tickerElem.css({
                "line-height": lh + 'px',
                "font-size": size + 'px'
            });
            
            var minHeight = 0;
            // get min height from hidden elements
            tickerElem.find('li').each(function(){
               var thisHeadline = $(this);
               thisHeadline.css({
                    display: 'block',
                    visibility: 'hiddden'
                });
                var thisHeight = thisHeadline.height();
                if ((thisHeight) > minHeight){ minHeight = thisHeight; }
                thisHeadline.css({
                    display: 'none',
                    visibility: 'visible'
                });
            });
            //console.log('px height', (heightFromBlock ? heightFromBlock : minHeight) );
            tickerElem.find('.news-list-ticker').css({
               "height": (heightFromBlock ? heightFromBlock : minHeight) + 'px',
            });
            $.simpleTicker(tickerElem,{'effectType': effect}, allTimers);

        });
    }
    tickersInit();
    $(window).resize(function() {
        delaySize(function(){
          tickersInit();
        }, 500);
    });
    
});
var delaySize = (function(){
  var timer = 0;
  return function(callback, ms){
    clearTimeout (timer);
    timer = setTimeout(callback, ms);
  };
})();

/**
 * jQuery simple Ticker plugin
 *
 * Copyright (c) 2012 miraoto
 * Dual licensed under the MIT and GPL licenses:
 * http://www.opensource.org/licenses/mit-license.php
 * http://www.gnu.org/licenses/gpl.html
 *
 */
(function($) {
  $.simpleTicker =function(element, options, timers) {
    var defaults = {
      speed : 1000,
      delay : 4000,
      easing : 'swing',
      effectType : 'slide'
    }

    var param = {
      'ul' : '',
      'li' : '',
      'initList' : '',
      'ulWidth'  : '',
      'liHeight' : '',
      'tickerHook' : 'tickerHook',
      'effect' : {}
    }

    var plugin = this;
        plugin.settings = {}

    var $element = $(element),
        element = element;

    plugin.init = function() {
        
        
      plugin.settings = $.extend({}, defaults, options);
      param.ul = element.children('ul');
      param.li = element.find('li');
      param.initList = element.find('li:first');
      param.ulWidth  = param.ul.width();
      param.liHeight = param.li.height();

      element.css({"height":(param.liHeight)});
      param.li.css({top:'0',left:'0',position:'absolute'});

      //dispatch
      switch (plugin.settings.effectType) {
        case 'fade':
          plugin.effect.fade();
          break;
        case 'roll':
          plugin.effect.roll();
          break;
        case 'slide':
          plugin.effect.slide();
          break;
      }
      plugin.effect.exec();
    }

    plugin.effect = {};

    plugin.effect.exec = function() {
      param.initList.css(param.effect.init.css)
                    .animate(param.effect.init.animate,plugin.settings.speed,plugin.settings.easing)
                    .addClass(param.tickerHook);
        if (param.li.length > 1) {
            var tid = setInterval(function(){
              element.find('.' + param.tickerHook)
                     .animate(param.effect.start.animate,plugin.settings.speed,plugin.settings.easing)
                     .next()
                     .css(param.effect.next.css)
                     .animate(param.effect.next.animate,plugin.settings.speed,plugin.settings.easing)
                     .addClass(param.tickerHook)
                     .end()
                     .appendTo(param.ul)
                     .css(param.effect.end.css)
                     .removeClass(param.tickerHook);
            },plugin.settings.delay);
            timers.push(tid);
        }
    }

    plugin.effect.fade = function() {
      param.effect = {
        'init' : {
          'css' : {display:'block',opacity:'0'},
          'animate' : {opacity:'1',zIndex:'98'}
        },
        'start' : {
          'animate' : {opacity:'0'}
        },
        'next' : {
          'css' : {display:'block',opacity:'0',zIndex:'99'},
          'animate' : {opacity:'1'}
        },
        'end' : {
          'css' : {display:'none',zIndex:'98'}
        }
      }
    }

    plugin.effect.roll = function() {
      param.effect = {
        'init' : {
          'css' : {top:'3em',display:'block',opacity:'0'},
          'animate' : {top:'0',opacity:'1',zIndex:'98'}
        },
        'start' : {
          'animate' : {top:'-3em',opacity:'0'}
        },
        'next' : {
          'css' : {top:'3em',display:'block',opacity:'0',zIndex:'99'},
          'animate' : {top:'0',opacity:'1'}
        },
        'end' : {
          'css' : {zIndex:'98'}
        }
      }
    }
  

    plugin.effect.slide = function() {
      param.effect = {
        'init' : {
          'css' : {left:(200),display:'block',opacity:'0'},
          'animate' : {left:'0',opacity:'1',zIndex:'98'}
        },
        'start' : {
          'animate' : {left:(-(200)),opacity:'0'}
        },
        'next' : {
          'css' : {left:(param.ulWidth),display:'block',opacity:'0',zIndex:'99'},
          'animate' : {left:'0',opacity:'1'}
        },
        'end' : {
          'css' : {zIndex:'98'}
        }
      }
    }

    plugin.init();
  }

  $.fn.simpleTicker = function(options) {
    return this.each(function() {
      if (undefined == $(this).data('simpleTicker')) {
        var plugin = new $.simpleTicker(this, options);
        $(this).data('simpleTicker', plugin);
      }
    });
  }
})(jQuery);;
function getUrlParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

$(document).ready(function () {

    // - export single session
    $('.btn-ics-export-session').on('click', function(){
        var keyData = $(this);
        var urlRoot = keyData.data('urlroot');
        post_data = [{
            'uuid': keyData.data('uuid'),
            'eventname': keyData.data('eventname'),
            'title': keyData.data('title'),
            'description': keyData.data('description'),
            'location': keyData.data('location'),
            'startdate': keyData.data('startdate').split(' ').join('T'),
            'enddate': keyData.data('enddate').split(' ').join('T'),
            'url': window.location.href,
            'timezone': keyData.data('timezone'),
        }];
    
        scheduleUtils.getIcalDownload(urlRoot, { 'events': post_data });
    
    });
    
    if (window.location.href.indexOf('/node/') !== -1){
        var tz = getUrlParameterByName('tz');
        if (tz && moment.tz.zone(tz)) {
            $('.agenda-session_time').each(function(){
                var elem = $(this);
                var start = elem.data('start');
                var end = elem.data('end');
                var eventtz = elem.data('eventtz');
                
                //{{ fixed_to_timezone(START, 'ddd D, MMM') }} {{ fixed_to_timezone(START, 'HH:mm a') }} - {{ fixed_to_timezone(END, 'HH:mm a') }}
                momentStart = moment(start).tz(eventtz, true).tz(tz);
                momentEnd = moment(end).tz(eventtz, true).tz(tz);
                timeStr = momentStart.format('ddd D, MMM') + ' ' + momentStart.format('h:mm a') + ' - ' + momentEnd.format('h:mm a') + ' ('+ tz + ')';
                elem.html('<p>' + timeStr + '</p>');
            });
        }
    }

});;
$(document).ready(function() {
    
    $(".toggle-criteria").click(function (e) {
        $toggleButton = $(this);
        //getting the sibling element with content
        $content = $toggleButton.siblings(".cat-criteria-content").eq(0);
        //open up the content needed - toggle the slide- if visible, slide up, if not slidedown.
        $content.slideToggle(300, function () {
            $toggleButton.text(function () {
                var msg = $(this).text();
                //change text based on condition
                return $content.is(":visible") ? msg.replace("View", "Hide") : msg.replace("Hide", "View"); //Hide criteria" : "View criteria";
            });
            $content.clearQueue();
        });
        
    });
    
});
;
/**
 * Legal agreement field manager
 */

var EvessioLegalAgreementField = (function(instance, sid) {
    var self = this;
    self.fieldContainer = $(instance);
    
    if (self.fieldContainer.hasClass('field-disabled')){
        //console.log('field is disabled');
        return;
    }
    self.fieldKey = self.fieldContainer.data('fieldkey');
    
    self.signatureOrg = self.fieldContainer.find(`#legalorg_${self.fieldKey}`);
    self.signatureAction = self.fieldContainer.find(`#sign_form_${self.fieldKey}`);
    self.agreementTargetField = self.fieldContainer.find(`#form_${self.fieldKey}`);
    self.agreement = self.fieldContainer.parent().find('#license_agreement');
    
    self.expander = self.fieldContainer.parent().find('.c-link');
    
    var productElement = self.fieldContainer.parents(".product").first();
    var productPrice = productElement.data('productPrice');
    var productName = productElement.data('productName');
    
    self.agreementFee = self.fieldContainer.parent().find('#license_fee');
    if (self.agreementFee.length){
        console.log("Product price >>", productElement.data('productName'), productPrice);
        self.agreementFee.text(productPrice);
    }
    
    // Use a regular expression to match the substring before the asterisk
    // expect the license duration to be contained in the product name e.g. "Finalist logo kit - One-year* license"
    // >> One-year
    const match = productName.match(/([^\s*]+)\s*\*/);
    
    // Extract the desired part if a match is found
    const licenseDuration = match ? match[1] : null;
    
    self.duration = self.fieldContainer.parent().find('#license_duration');
    if (licenseDuration && self.duration.length){
        console.log('duration:', licenseDuration);
        self.duration.text(licenseDuration);
    }
    
    
    // update collapsing content ids in case there are multiple per page
    var exContentId = `collapsable-content-${sid}`;
    self.expander.attr('href', `#${exContentId}`);
    self.agreement.find('#collapsable-content').attr('id', exContentId);
    
    self.dateField = self.agreement.find('#agreement_date');
    self.companyField = self.agreement.find('.agreement_company'); // class as company might be used in multiple places

    self.dateField.text(new Date().toLocaleDateString("en-US",{ weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
    
    var currentAgreement = $($.parseHTML(self.agreementTargetField.val()));
    
    // get values in previously signed doc
    var sigCompanyValue = currentAgreement ? currentAgreement.find('#agreement_company').text() : null;
    var sigDateValue = currentAgreement ? currentAgreement.find('#agreement_date').text() : null;
    
    // if we have a previous doc - update agreement placeholders
    if (sigCompanyValue){
        self.companyField.text(sigCompanyValue);
        self.dateField.text(sigDateValue)
    }
    
    // on click to sign
    self.signatureAction.on('click', function(){
        if (!self.signatureOrg.val()){
            alert("Please complete your company name in order to sign this agreement");
        }
        else {
            var signedDoc = self.agreement.wrap('<div></div>').html();
            self.agreementTargetField.val(signedDoc).focus().blur();
        }
    });
    // if the or signature is updated / changes
    self.signatureOrg.on('input', function(){
        var sigVal = $(this).val();
        
        // update agreement boilerplate
        self.companyField.text(sigVal);
        
        // update saved agreement dynamically
        if (sigVal && self.agreementTargetField.val()){
            var signedDoc = self.agreement.wrap('<div></div>').html();
            self.agreementTargetField.val(signedDoc).focus().blur();
        }
        // if it gets removed - clear agreement
        else if (!sigVal) {
            self.companyField.text('[YOUR COMPANY]');
            self.agreementTargetField.val('').focus().blur();
        }
    });
});

/**
 * Function to set legal agreement fields
 *
 **/
function setLegalAgreementFields() {
    var legalAgreementFields = {};
    var legalFieldContainer = $('.ev-leagl-agreement-field');
    if (legalFieldContainer.length){
        legalFieldContainer.each(function(sid){
            legalAgreementFields['laf-'+sid] = new EvessioLegalAgreementField(this, 'laf-'+sid);
        });
    }
}
$(document).ready(function(){
    // set form conditions
    setLegalAgreementFields();
    
    // Global triggers
    $('body').on('afterProductAdd', function(params){
        setLegalAgreementFields();
    });
});
;
//const script = document.createElement('script');
//script.type = 'text/javascript';
//script.src = 'https://cdn.jsdelivr.net/npm/tus-js-client@latest/dist/tus.min.js';
//document.head.appendChild(script);
addScriptResource('https://cdn.jsdelivr.net/npm/tus-js-client@latest/dist/tus.min.js', 'tus-file-loader');

var initProductWithVimeo = null;

/**
 * Class for handling Vimeo video upoads using TUS
 * @type {vimeoFileLoader}
 */
var vimeoFileLoader = (function (vimeoInner, productCode){
    var self = this;

    self.vimeoInner = vimeoInner;
    self.messageCont = vimeoInner.find('.message');

    self.loaderCont = vimeoInner.find('.vimeo-loader-cont');
    self.fileControls = vimeoInner.find('.file-controls');
    self.vimeoPlayer = vimeoInner.find('.vimeo-player');
    self.vimeoDelete = vimeoInner.find('.vimeo-delete');
    self.vimeoLink = vimeoInner.find('.vimeo-link');
    self.loadingSuccess = vimeoInner.find('.loading-success');

    self.reloadVimeoPlayer = vimeoInner.find('.reload-iframe');


    self.fileInput = vimeoInner.find('input.selected-file');
    self.fileToLoad = vimeoInner.find('.load-tus');
    self.fileToLoadButton = vimeoInner.find('.submit-loading-button');
    self.fileClearButton = vimeoInner.find('.clear-button');
    self.progressCont = vimeoInner.find('.progress');
    self.progressBar = vimeoInner.find('.progress-bar');

    self.fileLabel = vimeoInner.find('.custom-file-upload');
    self.productCode = productCode;

    self.fileSizeBytes = 0;
    self.file = null;
    self.originalLabel = self.fileLabel.html();
    self.vimeoVideoObject = {};
    self.videoId = self.fileInput.val() ? self.fileInput.val().split('/').pop() : null;
    self.uploadUrl = null;
    self.vimeoVideoUrl = null;
    
    var r = (Math.random() + 1).toString(36).substring(4);

    self.idx = 'vimeo_' + productCode + '_' + r;
    self.fileLabel.attr('for', self.idx);
    self.fileToLoad.attr('id', self.idx);
    self.fileInput.attr('id', 'file_'+self.idx);

    /**
     * Make initial call to set up video object in Vimeo
     * @param callback
     */
    self.initVimeoTUS = function (callback) {
        var formUrl = '../forms/vimeo-form/' + self.productCode + '?approach=tus&size='+self.fileSizeBytes+'&file='+self.file.name;

        self.messageCont.text('Preparing video for upload...');
        self.fileToLoadButton.prop('disabled', true);
        self.messageCont.show();
        $.ajax({
            url: formUrl,
            type: "GET",
            success: function(result) {
                //console.log(result);
                if(result.error){
                    self.messageCont.text("There was an error uploading this video please try again.");
                    setTimeout(function(){
                        self.deleteAndClear();
                    }, 2000)

                    return;
                }
                else {
                    self.vimeoVideoObject = result;
                    self.videoId = result.video_id;
                    self.uploadUrl = result.upload_link;
                    self.vimeoVideoUrl = result.embed?.embed_url || 'https://vimeo.com/' + result.uri.replace(/^\/+/, '');
                    self.setFileInputValue(self.vimeoVideoUrl);
                    self.messageCont.hide();
                    callback();
                }
            },
            error: function(jqXHR, error) {
                console.log("Failed because: " + error);
                self.messageCont.text(error);
            }
        });
    };

    self.updateProgress = function(percentage){
        var pval = percentage+'%';
        self.progressBar.css('width', pval).attr('aria-valuenow', percentage).text(pval);
    };

    /**
     * Resumable file uploader using tus
     */
    self.uploadTUSVimeo = function(){

        // Create the tus upload similar to the example from above
        self.updateProgress(0);
        self.progressCont.show();
        var upload = new tus.Upload(self.file, {
            uploadUrl: self.uploadUrl,
            onError: function(error) {
                console.log("Failed because: " + error);
                self.updateProgress(0);
                self.progressCont.hide();
                self.fileToLoadButton.prop('disabled', false);
            },
            // Callback for reporting upload progress
            onProgress: function(bytesUploaded, bytesTotal) {
                var percentage = (bytesUploaded / bytesTotal * 100).toFixed(2)
                //console.log(bytesUploaded, bytesTotal, percentage + "%");
                self.updateProgress(percentage);
            },
            onSuccess: function() {
                //console.log("Download %s from %s", upload.file.name, upload.url);
                self.uploadComplete();
            }
        })
        // Start the upload
        upload.start();
    };

    self.sendDeletion = function(videoId){
        self.messageCont.text('Deleting video...');
        self.messageCont.show();
        $.ajax({
            url: '../forms/vimeo-video/' + self.videoId,
            type: "POST",
            data: {'product_code': self.productCode, 'response_key': self.fileInput.attr('name')},
            success: function() {
                //console.log('deleted:', self.videoId);
                self.messageCont.hide();
                self.clearValues();
                self.loaderCont.show();

            },
            error: function(jqXHR, error) {
                console.log("Failed because: " + error);
                self.messageCont.text(error);
                self.loaderCont.show();
            }
        });
    };

    self.doValidation = function(){
        setTimeout(function(){
            self.fileInput.focus();
            self.fileInput.change();
            self.fileInput.blur();
        },1);
    }
    self.setFileInputValue = function (value) {
        self.fileInput.val(value);
        self.doValidation();
    };
    self.formatBytes = function(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    self.loadVideoPreview = function(){
        var savedUrl = self.fileInput.val();
        var url = 'https://player.vimeo.com/video/'+self.videoId+'?title=0&byline=0&portrait=0';
        if (savedUrl.includes("player.vimeo.com")) {
            url = self.fileInput.val() +'&title=0&byline=0&portrait=0';
        }
        self.vimeoPlayer.attr('src', url);
        self.vimeoLink.attr('href', url) ; //'https://vimeo.com/' + self.videoId)
    }

    self.uploadComplete = function(){
        self.progressCont.hide();
        setTimeout(function(){
            self.loadVideoPreview();
        }, 1000);
        self.fileControls.show();
        self.loaderCont.hide();
        self.fileToLoadButton.prop('disabled', false);
        self.doValidation();
        self.loadingSuccess.show();
    };

    self.clearValues = function(){
        self.fileToLoad.val('')
        self.file = null;
        self.videoId = null;
        self.uploadUrl = null;
        self.vimeoVideoUrl = null;
        self.vimeoVideoObject = {};
        self.fileLabel.html(self.originalLabel);
        self.fileToLoadButton.hide();
        self.fileClearButton.hide();
        self.vimeoPlayer.attr('src', '');
        self.messageCont.hide();
        self.messageCont.text('');
        self.fileToLoadButton.prop('disabled', false);
    };

    self.deleteAndClear = function(){
        if (self.videoId){
            self.fileControls.hide();
            self.sendDeletion(self.videoId);
            self.setFileInputValue(null);
        }
        else {
            self.clearValues();
            self.fileControls.hide();
            self.loaderCont.show();
        }

    };

    // read the selected file on selected
    self.fileToLoad.bind('change', function() {
        self.file = this.files[0];
        self.fileSizeBytes = self.file.size;
        self.fileTitle = $('<span>' + self.file.name + ' (' + self.formatBytes(self.fileSizeBytes) + ')</span>');
        self.fileLabel.html(self.fileTitle);
        self.fileToLoadButton.show();
        self.fileClearButton.show();
    });

    // click to process upload
    self.fileToLoadButton.on('click', function(){
       console.log('get upload info:', self.file, self.fileSizeBytes);
       self.initVimeoTUS(self.uploadTUSVimeo);
       return false;
    });

    // clear the file and delete the uploaded viadeo
    self.fileClearButton.on('click', function(){
        self.deleteAndClear();
        return false;
    });

    self.vimeoDelete.on('click', function(){
        self.deleteAndClear();
        return false;
    });

    self.reloadVimeoPlayer.on('click', function(){
        self.loadVideoPreview();
        return false;
    });
});

$(document).ready(function(){

    var vimeLoaders = {};
    initProductWithVimeo = function(form) {
        var container = form ? form.find('.vimeo-inner') : $('.vimeo-inner');

        container.each(function() {
            var vimeoInner = $(this);
            var productCode = vimeoInner.closest("div.forms").data('product-code');
            //console.log('container', productCode);
            vimeLoaders[productCode] = new vimeoFileLoader(vimeoInner, productCode)
        });
    };

    initProductWithVimeo();
});
;

$("document").ready(function(){
    
    $.validator.addMethod('wordLimit', function(value, element) {
        
        element = $(element);
        
        //var wordLimit = parseInt(element.parent().find('span.word-left').html());
        var wordLimitElement = element.parent().find('span.word-left');
        if (wordLimitElement.length === 0 || isNaN(parseInt(wordLimitElement.html()))) {
            console.warn("wordLimit span not found or invalid for", element);
            return true;  // Allow validation to pass instead of breaking
        }
        var wordLimit = parseInt(wordLimitElement.html());

        var textString = element.val() || "";
        

        var wordsWithSeparators = textString.match(/(\s*\S+)/g) || [];
        var words = wordsWithSeparators.length;
        
        if (words > wordLimit) {
            // Split the string on first 200 words and rejoin on spaces
            var trimmed = wordsWithSeparators.slice(0, wordLimit).join('');
            // Add a space at the end to keep new typing making new words
            $(element).val(trimmed + " ");
            // add error class
            if (!$(element[0]).hasClass("limit-exceeded")) {
                $(element[0]).addClass("limit-exceeded");
            }
            $(element[0]).focus();
            // notify user
            var label = element.parent().find('label.control-label').text();
            notificationManager.error("Word limit exceeded, content truncated in '" + label + "'");
        } else if (words < wordLimit) {
            element.parent().find('span.word-used').text(words);
            // remove error class
            if ($(element[0]).hasClass("limit-exceeded")) {
                $(element[0]).removeClass("limit-exceeded");
            }
        } else {
            element.parent().find('span.word-used').text(words);
        }
        return true;
    });

    $('textarea.word-limit').each(function(){
        var element = $(this);
        if(element[0].value.match(/\S+/g) !== null){
            words = element[0].value.match(/\S+/g).length;
            element.parent().find('span.word-used').text(words);
        }
    });

});

$(document).ready(function() {
    $(".word-limit").each(function(index, element) {
        var $element = $(element);
        var $form = $element.closest("form");

        if ($form.length === 0) {
            console.warn("No form found for element:", $element.attr("id"));
            return; // Skip applying validation
        }

        // **Assign a unique ID to the form if it doesn’t have one**
        if (!$form.attr("id")) {
            var uniqueFormId = "form-auto-" + index;
            $form.attr("id", uniqueFormId);
        }

        // **Step 1: Ensure Validator Exists Before Making Changes**
        var validator = $form.data("validator");
        if (!validator) {
            console.warn("Validator not found for form:", $form.attr("id"));
            return;
        }

        // **Step 2: Remove 'wordLimit' validation rule from the element**
        $element.rules("remove", "wordLimit")

        // **Step 3: Remove the `validators="wordLimit"` attribute**
        if ($element.attr("validators")) {
            $element.removeAttr("validators");
        }

        // **Step 4: Fully Remove the Field from Validator Instance**
        var fieldName = $element.attr("name");

        if (validator.settings.rules[fieldName]) {
            delete validator.settings.rules[fieldName];

            // Also remove error messages related to this field
            validator.errorMap[fieldName] = undefined;
            validator.errorList = validator.errorList.filter(error => error.element.name !== fieldName);
        }

        // **Step 5: Refresh Form Validation State**
        validator.resetForm();  // Clears all validation errors
        
        
        // **Step 6: Get Word Limit for This Field**
        var wordLimitElement = $element.parent().find("span.word-left");
        var wordLimit = wordLimitElement.length > 0 ? parseInt(wordLimitElement.text(), 10) : null;

        if (!wordLimit || isNaN(wordLimit)) {
            console.warn("No valid word limit found for:", $element.attr("id"));
            return;
        }

        //console.log("Reapplying 'wordLimit' rule to:", fieldName, "with limit:", wordLimit);

        // **Step 7: Reapply the `wordLimit` Rule**
        $element.rules("add", {
            wordLimit: true,
            messages: {
                wordLimit: "You have exceeded the word limit of " + wordLimit
            }
        });

        // **Step 8: Mark This Field as Processed**
        $element.attr("data-wordLimit-applied", "true");
        
    });

});;
$(document).ready(function() {
    $('.ev-testimonial-list').each(function(index, el) {
        var listElem = $(this);
        var youtubeCode = listElem.data('youtube-code');
        var wrapper = $(el).parent('.ev-testimonial-list-wrapper');
        var color = $(el).css('background-color');
        $(wrapper).css('background-color', color);
        if (youtubeCode){
            $(wrapper).tubular({videoId: youtubeCode});
        }
    });
});;
// selectes for hidden opt-out fields
var optFields = {
    opt_out_all: { selector: '.form-group.ev-field-haymarket-all-out', state: false },
    opt_out_post: { selector: '.form-group.ev-field-3rd-party-post-out', state: false },
    opt_out_email: { selector: '.form-group.ev-field-3rd-party-email-out', state: false },
}

function updatePrefsFields(fieldName, fieldVal, isChecked){
    // check all hidden form options
    $(optFields[fieldName].selector).each(function(){
        $(this).find('input').prop("checked", isChecked );
    })
    
    // check all option fields of the same type
    $('.ev-prefs-optout').each(function(){
        $(this).find('input.form-field.'+fieldName).prop("checked", isChecked );
    });

}
function initialisePrefsOptout(src){
    
    var prefsOptOuts = $('.ev-prefs-optout');
    //console.log('initialisePrefsOptout', src, prefsOptOuts);
    
    if (prefsOptOuts.length){
        
        // get any saved values from the first form
        // set the state for all options from first form unless we have a first load or first prod
        var forceState = (src === 'docReady' || (src === 'addProd' && prefsOptOuts.length === 1));
        Object.keys(optFields).forEach(function(field){
            optFields[field].state = forceState ? false : $(optFields[field].selector).first().find('input').is(':checked');
            updatePrefsFields(field, null, optFields[field].state);
            $(optFields[field].selector).hide();
        });
        
        $('.ev-prefs-optout').each(function(){
            var srcNode = $(this);
            var fieldInstanceId = srcNode.data('field-instance-id');
            var isFormPart = srcNode.parent().hasClass('form-part-field');
            
            
            var publisherName = srcNode.find('input[type="text"]').val();
            if (publisherName) {
                $('.publisher-name').each(function(){
                    $(this).text(publisherName);
                });
            }
            srcNode.find('.privacyprefs').on('click', function(event){
                event.stopPropagation();
                var clicked = $(this);
                var target = clicked.data('target');
               $(`#${target}`).toggle('normal');
            });
            
        });
    }
}
$( window ).on("load", function() {
    $("body").on("afterProductAdd", function(params){
    	initialisePrefsOptout('addProd');
    });
});


$(document).ready(function(){
    initialisePrefsOptout('docReady');
});

;
$(document).ready(function () {
    jQuery.validator.addMethod("socialUrl", function (value, element) {
        if (value === "") {
            return true;
        }
        var defaultPattern = "^(https?:\/\/)?((([0-9]{1,3}\.){3}[0-9]{1,3})|([a-zA-Z0-9_\.\-]+\.[a-zA-Z]{2,3}))(:[0-9]+)?(\/[a-zA-Z0-9_\.\-]+)*\/?$";
        var elem = $(element);
        var elemPattern = elem.attr("pattern");
        var usePattern = (elemPattern && elemPattern !== "") ? elemPattern : defaultPattern;
        var regex = new RegExp(usePattern);
        return regex.test(value);

    }, "Please enter the correct social link");
});
;
$(document).ready(function() {
    $('.ev-spacer').each(function(index, el) {
        var spacerElem = $(this);
        var spacerHorizontal = (spacerElem.hasClass('ev-spacer-horizontal'))?'true':'false';
        var spacerLeft = spacerElem.data('spacer-left');
        var spacerRight = spacerElem.data('spacer-right');

        if (spacerHorizontal == 'true') {
            var parentColumn = spacerElem.parent('[class^="col-"]');
            var wrap = '<div class="ev-spacer-wrapper" style="';
            wrap += (spacerLeft && spacerLeft !== '' && !spacerLeft.startsWith('NaN'))?'padding-left:' + spacerLeft + '; ':'';
            wrap += (spacerRight && spacerRight !== '' && !spacerRight.startsWith('NaN'))?'padding-right:' + spacerRight + '; ':'';
            wrap += '"></div>';
            parentColumn.wrapInner(wrap);
        }
            
    });
});
;
/* basket */
(function() {
    function Basket() {
        var self = this;

        self.init = function () {
            self.basket = $('.basket');
            self.emptyIcon = self.basket.hasClass('basket-empty');
            self.basketItemsLength = Number($('body').data('products-count') || 0);

            if (self.basketItemsLength > 0) {
                self.set_full_state_basket_icon();
            }
        };

        self.set_full_state_basket_icon = function () {
            self.basket
                .removeClass('basket-empty')
                .addClass('basket-full');

            self.basket.find('div.empty').hide();
            self.basket.find('a').show();

            self.emptyIcon = false;

            self.basket.find('a span.basket-prod')
                .text(self.basketItemsLength);
        };
    }

    $(document).ready(function () {
        var basket = new Basket();
        basket.init();
    });
}).call(this);;
var sheduleModels = [];
var pageSchedules = {};
var downloadSessions = {};
var viewParams = ['view-date', 'view-type'];
var showLoaderAfter = 1000;


var scheduleUtils = {

    /* ics downloads
     * @urlRoot {string} e.g. /shortname/lang/
     * @post_data {object} e.g. { 'events': [LIST_OF_SESSION_OBJECTS] }
     */
    getIcalDownload: function(urlRoot, post_data){

        $.ajax({
            type: "POST",
            url: urlRoot + 'async/ical',
            data: JSON.stringify(post_data),
            contentType: "application/json",
            dataType: "json",
            cache: false,
            async: true,
            headers: {
              "cache-control": "no-cache",
              "pragma": "no-cache"
            },
            success: function(response, status, xhr) {

                var filename = response['filename'];
                var type = 'text/calendar';
                var blob = new Blob([response['file']], { type: type });

                if (typeof window.navigator.msSaveBlob !== 'undefined') {
                    // IE workaround for "HTML7007: One or more blob URLs were revoked by closing the blob for which they were created. These URLs will no longer resolve as the data backing the URL has been freed."
                    window.navigator.msSaveBlob(blob, filename);
                }
                else {
                    var URL = window.URL || window.webkitURL;
                    var downloadUrl = URL.createObjectURL(blob);

                    if (filename) {
                        // use HTML5 a[download] attribute to specify filename
                        var a = document.createElement("a");
                        // safari doesn't support this yet
                        if (typeof a.download === 'undefined') {
                            window.location = downloadUrl;
                        }
                        else {
                            a.href = downloadUrl;
                            a.download = filename;
                            document.body.appendChild(a);
                            a.click();
                        }
                    }
                    else {
                        window.location = downloadUrl;
                    }
                    setTimeout(function () { URL.revokeObjectURL(downloadUrl); }, 100); // cleanup
                }
            },
            error: function( jqXhr, textStatus, errorThrown ){
                console.log( errorThrown );
            }
        });
    },
    // expect list of required params
    getParams: function(params){
        if (!Array.isArray(params) || !params.length){
            return {};
        }
        var keyVals = {};
        var returnVals = {};
        var sPageURL = window.location.search.substring(1);
        if (!sPageURL){
            return;
        }
        var sURLVariables = sPageURL.split('&');
        for (var i = 0; i < sURLVariables.length; i++) {
            var sKeyVal = sURLVariables[i].split('=');
            keyVals[sKeyVal[0]] = sKeyVal[1];
        }
        // map required params against existing URL params if there is a value
        for (var p = 0; p < params.length; p++) {
            if (keyVals[params[p]]){
                returnVals[params[p]] = keyVals[params[p]];
            }
        }

        return returnVals;
    },
    getViewParams: function(){
        var scheduleViewParams = {};
        var sPageURL = window.location.search.substring(1);
        if (!sPageURL){ return; }
        var sURLVariables = sPageURL.split('&');
    
        for (var i = 0; i < sURLVariables.length; i++) {
            var sKeySchedVal = sURLVariables[i].split('=');
            var keySched = sKeySchedVal[0];
            var keySchedList = keySched.split('~');
    
            var viewParam = keySchedList[0];      // e.g. "topics"
            var scheduleId = keySchedList[1];     // e.g. "0"
            var val = decodeURIComponent(sKeySchedVal[1] || '');
    
            if (!scheduleViewParams[scheduleId]){
                scheduleViewParams[scheduleId] = {};
            }
            scheduleViewParams[scheduleId][viewParam] = val;
        }
        return scheduleViewParams;
    },

    // set url params for initial state of schedule view
    // if paramVal is null, remove param
    updateURLParameter: function(param, paramVal){
        var url = window.location.href;
        var newAdditionalURL = "";
        var tempArray = url.split("?");
        var baseURL = tempArray[0];
        var additionalURL = tempArray[1];
        var temp = "";
        if (additionalURL) {
            tempArray = additionalURL.split("&");
            for (var i=0; i<tempArray.length; i++){
                if(tempArray[i].split('=')[0] !== param){
                    newAdditionalURL += temp + tempArray[i];
                    temp = "&";
                }
            }
        }

        var newParam = (paramVal) ? '&' + param + "=" + paramVal : '';
        return baseURL + "?" + newAdditionalURL + newParam;
    },
    updateURL: function(param, paramVal){
        window.history.replaceState('', '', scheduleUtils.updateURLParameter(param, paramVal));
    },
    closePopover: function(){
        $('.popover').popover('hide');
    }
};


var scheduleViewBuilder = (function(view, agendas, scheduleContainerElem, scheduleIndex, viewConfig) {
    var self = this;
    self.view = view;
    self.agendas = agendas;
    self.scheduleIndex = scheduleIndex;
    self.selectedDayId = viewConfig.selected_day_id;
    self.topicStyle = viewConfig.topic_style;
    self.icsDownload = viewConfig.ics_download;
    self.viewEnvironment = viewConfig.view_environment;
    self.showBookingIcons = viewConfig.show_booking_icons;
    self.showFavouriteIcons = viewConfig.show_favourite_icons;
    self.userFullname = viewConfig.user_fullname;
    self.enableDetailView = viewConfig.enable_detail_view;
    self.view_timezone = viewConfig.view_timezone;
    self.view_timezone_zz = viewConfig.view_timezone_zz;
    self.timezone_show_info = viewConfig.timezone_show_info;
    self.event_timezone = viewConfig.event_timezone;

    self.schedulerContainerCssClass = 'schedule-main';
    self.sessionPlaceholderCssClass = 'schedule-session-placeholder';
    self.cellCssClass = 'schedule-cell';
    self.lineHeight = 80;     // height of one half-hour line in grid
    self.borderWidth = 1;
    self.sessions = [];
    self.maxCols = 5;
    self.sbs_sessions = viewConfig.sbs_sessions;
    self.outerContainer = $('#' + scheduleContainerElem.data('scheduleId'));

    self.showIcsDownload = self.icsDownload === 'all' || (self.viewEnvironment !== 'Schedule' && self.icsDownload === 'public') || (self.viewEnvironment === 'Schedule' && self.icsDownload === 'personal');
    
    self.getViewTimeMoment = function(dateString){
        return moment(dateString).tz(self.event_timezone, true).tz(self.view_timezone);
    }
    
    self.extractHours = function(datetime){
        var m_datetime = moment(datetime);
        var hours = parseInt(m_datetime.format('HH'));
        var minutes = parseInt(m_datetime.format('mm'));

        return hours + Math.round((minutes / 60) * 100 ) / 100;
    };

    self.allDays = function(){
        return self.selectedDayId === 'ALL';
    };

    // set lighter agenda colours
    self.shadeColor = function(color, percent) {   // hex only
        var f=parseInt(color.slice(1),16),t=percent<0?0:255,p=percent<0?percent*-1:percent,R=f>>16,G=f>>8&0x00FF,B=f&0x0000FF;
        return "#"+(0x1000000+(Math.round((t-R)*p)+R)*0x10000+(Math.round((t-G)*p)+G)*0x100+(Math.round((t-B)*p)+B)).toString(16).slice(1);
    };
    
    self.slugify = function(str) {
      return String(str)
        .normalize('NFKD') // split accented characters into their base characters and diacritical marks
        .replace(/[\u0300-\u036f]/g, '') // remove all the accents, which happen to be all in the \u03xx UNICODE block.
        .trim() // trim leading or trailing whitespace
        .toLowerCase() // convert to lowercase
        .replace(/[^a-z0-9 -]/g, '') // remove non-alphanumeric characters
        .replace(/\s+/g, '-') // replace spaces with hyphens
        .replace(/-+/g, '-'); // remove consecutive hyphens
    };

    self.calcScheduleTimeRange = function(sessions) {
        var dates = {};

        _.forEach(sessions, function (s) {

            if(s.location){
                // store times against dates in case timezone shifts cause sessions to flow into previous or next day
                if (!dates[s.startDate]){
                    dates[s.startDate] = {
                        minStartDate: null,
                        maxEndDate: null
                    }
                }

                if(!dates[s.startDate].minStartDate || s.startTime < dates[s.startDate].minStartDate){
                    dates[s.startDate].minStartDate =  s.startTime;
                }

                if(!dates[s.startDate].maxEndDate || s.endTime > dates[s.startDate].maxEndDate){
                    dates[s.startDate].maxEndDate = s.endTime;
                }
            }
        });

        // build min and max time for sessions range
        // anchor each min/max on hours or quarters of hours so that the range can be show in in 15min increments
        var dateTimeRanges = [];
        _(dates).keys().sortBy().forEach(function(date, idx){

            var nextDate = {
                date: date,
                startTime: Math.floor(dates[date].minStartDate * 4) / 4,
                endTime: Math.ceil(dates[date].maxEndDate * 4) / 4,
            }
            // if we have a previous date, send it's end to midnight so we have a full day range
            // also set the current date to start at midnight
            if (dateTimeRanges[idx-1]){
                dateTimeRanges[idx-1].endTime = 24;
                nextDate.startTime = 0;
            }
            dateTimeRanges.push(nextDate);

        });
        return dateTimeRanges;
    };

    self.pluralize = function(name, itemcount){
        return itemcount > 1 ? name + 's' : name;
    };

    self.toTimeString = function(value) {
        var pref = 'am';

        if (value >= 12){
            pref = 'pm';

            if (value >= 13){
                value = value - 12;
            }
        }
        return (value < 10 ? ' ' : '') + Math.floor(value) + ':' + (value - Math.floor(value) > 0 ? Math.round((value - Math.floor(value)) * 60).toString() : '00') + pref;
    };


    self.getCardHeight = function(duration) {
        return (self.lineHeight + (self.borderWidth * 2)) * (duration * 2) - 1;
    };

    self.getCardTopPosition = function(timelineIndex, minDiff) {
        //minDiff ||= 0;
        minDiff = minDiff ? Math.round((minDiff/15)*(self.lineHeight/2), 0) : 0 ;
        return (((self.lineHeight/2) + self.borderWidth) *  timelineIndex) + minDiff ;
    };

    // return short form tz info if view option is set e.g. BST, EST
    self.getSessionZZ = function(){
        if ( ['all', 'sessions'].indexOf(self.timezone_show_info) > -1 ){
            return ' (' + self.view_timezone_zz + ')';
        }
        return '';
    };

    self.calcSessionWidth = function(sessions) {
        var defaultWidth = 100;
        var intersections = {};

        _.forEach(sessions, function (t) {
            intersections[t.id] = 0;

            _.forEach(sessions, function (t2) {
                if (t2.id !== t.id && t.startDate == t2.startDate && t.startTime < t2.endTime && t.endTime > t2.startTime) {
                    intersections[t.id]++;
                }
            });
        });

        var index = 0;
        _.forEach(sessions, function (t) {
            if(intersections[t.id]){
                t.width = defaultWidth / (intersections[t.id] + 1);
                t.offset = index * t.width;
                index++;
            }
            else{
                t.width = defaultWidth;
                t.offset = 0;
            }
        });
    };

    self._getBookIconHTML = function(session, iconType){
        var iconTitle, iconClass, stateClass;

        if (iconType === 'book'){
            iconClass = session.is_booked ? 'fa-calendar-check-o' : 'fa-calendar-plus-o';
            iconTitle = session.is_booked ? 'Booked' : 'Book session';
            stateClass = session.is_booked ? 'session-personal' : 'session-available';

            if (!session.is_booked && session.fully_booked){
                return '<span class="fully-booked">Fully booked</span>';
            }
        }
        else {
            iconTitle = session.is_favourite ? 'In My Schedule' : 'Add to My Schedule';
            iconClass = session.is_favourite ? 'fa-star' : 'fa-star-o';
            stateClass = session.is_favourite ? 'session-personal' : 'session-available';
        }

        return '<i data-toggle="tooltip" data-placement="left" title="' + iconTitle + '" class="fa fa-2x ' + iconClass + ' ' + stateClass + '"></i>';
    };

    self.getSessionIcons = function(session){
        var template = '';

        if (session.is_speaker || session.is_org_admin){
            var labelText = session.is_speaker ? 'My Session' : 'Org Session';
            template = '<span>' + labelText + '</span>';

            if (session.edit_url){
                template += '<span class="my-session-icon"><i class="fa fa-pencil-square"></i></span>';
                template = '<a href="' + session.edit_url + '">' + template + '</a>';
            }
        }
        else if (session.session_bookable) {
            if (session.booking_allowed && self.showBookingIcons){
                template += '<span class="book-session-btn">' + self._getBookIconHTML(session, 'book') + '</span>';
            }
            if (self.showFavouriteIcons){
                template += '<span class="favor-session-btn">' + self._getBookIconHTML(session, 'fav') + '</span>';
            }
        }
        if (self.showIcsDownload) { template += self._getSelectForDownload(session); }

        return '<div class="book-icons">' + template + '</div>';
    };

    self.getSessionTemplate = function(session){

        var template = '<div class="session-template" data-agenda-name="' + session.agenda_name + '">';

        if (session.book_url){
            template += self.getSessionIcons(session);
        }

        var typeclass = session.type ? 'session-type' : '';

        template += '<div class="name-template">' +
                        '<div class="session-name"><a href="' + session.link + '?tz=' + self.view_timezone +'">' + session.name + '</a></div>' +
                        '<span class="' + typeclass + '">' + session.type + '</span>' +
                    '</div>';

        if (self.view === 'compact' || self.view === 'location'){

            template += '<div class="session-location">';
            template += self.allDays() ? '<span class="session-date">' + session.startDateString + '</span>' : '';
            template += '<span class="session-time">' + session.startTimeString + ' - ' + session.endTimeString + self.getSessionZZ() + '</span>';

            if (self.view === 'compact'){
                template += '<span class="session-location-time"><i class="fa fa-map-marker"></i> ' + session.location + '</span>';
            }
            template += '</div>';

            if ( self.enableDetailView && session.description ){
                 template += '<div class="session-description">' + session.description + '</div>';
            }

            if (session.speakers.length){
                template += '<div class="session-speakers"><div class="speakers-title">' + self.pluralize('Speaker', session.speakers.length) + '</div>'
                template += self.buildCollaboratorsDetails(session.speakers, session.id);
                template += '</div>';
            }

            if (self.enableDetailView && session.sponsors.length){
    	        template += '<div class="schedule-session-sponsors"><div class="session-label">' + self.pluralize('Sponsor', session.sponsors.length) + '</div><div class="session-value">' + self.buildCollaboratorsDetails(session.sponsors) + '</div><div class="clearfix"></div></div>';
    	    }

    	    if (self.enableDetailView && session.exhibitors.length){
    	        template += '<div class="schedule-session-exhibitors"><div class="session-label">' + self.pluralize('Exhibitor', session.exhibitors.length) + '</div><div class="session-value">' + self.buildCollaboratorsDetails(session.exhibitors) + '</div><div class="clearfix"></div></div>';
    	    }
        }

        return template + '<div class="topic-list">' + session.topic_string + '</div></div>';
    };


    self.buildCollaboratorsDetails = function(collabs, sessionId){
        var result = [];

        _.forEach(collabs, function(c){
            var item = '<div class="collaborator-item clearfix" id="sesscollab-' + sessionId + '-' + c.id +'">';
            item += c.logo ? '<div class="collab-logo" style="background-image: url(' + c.logo + ');">' : '<div class="collab-logo no-image">';
            item += '</div><div class="collab-name"><a href="' + c.link + '">' + c.name + '</a>';
            item += (c.job || c.org ? '<div class="collab-org">' : '') + (c.job ? '<span>' + c.job + '</span>' : '') + (c.org ? '<span> - ' + c.org + '</span>' : '') + (c.job || c.org ? '</div>' : '') + '</div>';
            item += c.org_logo ? '<div class="collab-org-logo" style="background-image: url(' + c.org_logo + ');"></div>' : '';
            item = item + '</div>';

            result.push(item)
        });

        return result.join('');
    };

    self.buildSessionDetails = function(session){
        var content = '';

        if (session.description){
            content += '<div class="schedule-session-desc"><span class="session-value">' + session.description + '</span></div>'; // description
            content += '<hr class="desc-separator" />'; // separator
        }

        if (session.speakers.length){
            content += '<div class="schedule-session-speakers"><div class="session-label">' + self.pluralize('Speaker', session.speakers.length) + '</div><div class="session-value">' + self.buildCollaboratorsDetails(session.speakers, session.id) + '</div><div class="clearfix"></div></div>';
        }

        if (session.sponsors.length){
            content += '<div class="schedule-session-sponsors"><div class="session-label">' + self.pluralize('Sponsor', session.sponsors.length) + '</div><div class="session-value">' + self.buildCollaboratorsDetails(session.sponsors, session.id) + '</div><div class="clearfix"></div></div>';
        }

        if (session.exhibitors.length){
            content += '<div class="schedule-session-exhibitors"><div class="session-label">' + self.pluralize('Exhibitor', session.exhibitors.length) + '</div><div class="session-value">' + self.buildCollaboratorsDetails(session.exhibitors, session.id) + '</div><div class="clearfix"></div></div>';
        }

        if (session.speakers.length || session.sponsors.length || session.exhibitors.length){
            content += '<hr class="collab-separator" />'; // users separator
        }

        var date = self.getViewTimeMoment(session.start).format('ddd D, MMM') + ' ' +
            self.getViewTimeMoment(session.start).format('h:mm a') + ' - ' +
            self.getViewTimeMoment(session.end).format('h:mm a') + self.getSessionZZ();
        content += '<div class="schedule-session-date"><span class="session-value">' + date + '</span></div>';

        if (session.location){
            content += '<div class="schedule-session-location"><span class="session-value">' + session.location + '</span></div>';
        }

        if (session.type){
            content += '<div class="schedule-session-type"><span class="session-value">' + session.type + '</span></div>';
        }

        if (session.topic_string){
            content += '<div class="schedule-session-topics"><span class="session-value">' + session.topic_string + '</span></div>';
        }

        return '<div class="schedule-details">' + content + '</div>';
    };
    self.buildPopoverTitle = function(session){
        return '<div onclick="scheduleUtils.closePopover();" class="popover-title-bar"><i class="fa fa-times pull-right"></i>' + session.name + '</div>';
    };

    self.buildCollaboratorsForPrint = function(collabs, sessionId){
        var result = [];
        _.forEach(collabs, function(c){
            var item = '<div class="collaborator-item clearfix" id="sesscollab-' + sessionId + '-' + c.id +'">';
            item += '<div class="collab-name"><b>' + c.name + '</b>';
            item += (c.job || c.org ? '<div class="collab-org text-muted">' : '') + (c.job ? '<span>' + c.job + '</span>' : '') + (c.org ? '<span> - ' + c.org + '</span>' : '') + (c.job || c.org ? '</div>' : '') + '</div>';
            item = item + '</div>';

            result.push(item)
        });
        return result.join('');
    };
    self.getSessionsForPrint = function(data){
        var html = '<div class="sessions-print-cont">' +
            '<h3 class="text-center">' + data.config.eventname + '</h3>' +
            '<div class="text-center text-muted">"My Schedule" for ' + self.userFullname + ' exported on: ' + moment().format('ddd Do MMMM YYYY HH:mm:ss') + '</div>';

        var byDate = _.groupBy(data.sessions, function(session){
           return  moment(session.start).tz(self.view_timezone).format('ddd Do MMMM YYYY');
        });

        html += '<div class="schedule-container">';

        _.forEach(byDate, function(sessions, date){


            html += '<div class="date-row">' + date + '</div>';

            _.forEach(sessions, function(session){

                role = '';
                if (session.is_speaker){
                    role = '[SPEAKING] ';
                }
                else if (session.is_org_admin) {
                    role = '[ADMIN] ';
                }
                var subject = role + session.name;

                html += '<div class="session-row clearfix">' +

                '<div class="session-date">' +
                    moment(session.start).tz(self.view_timezone).format('h:mm a') + '<i class="fa fa-fw fa-caret-right"></i><br>' +
                    moment(session.end).tz(self.view_timezone).format('h:mm a') + '<i class="fa fa-fw"></i>' + self.getSessionZZ() +
                '</div>'+
                '<div class="session-info">' +
                    '<b style="font-size: 1.1em;">' + subject + '</b>' +
                    (session.location ? '<div><i class="fa fa-fw fa-square-o"></i>' + session.location + '</div>' : '') +
                    '<p>' + session.description + '</p>';

                    if (session.speakers.length){
                        html += '<div class="schedule-session-speakers clearfix"><div class="session-label">' + self.pluralize('Speaker', session.speakers.length) + '</div><div class="session-value">' + self.buildCollaboratorsForPrint(session.speakers, session.id) + '</div></div>';
                    }

                html += '</div></div>';
            });

        });
        html += '</div></div>';
        return html;
    };

    // print sessions
    self.printSessions = function(config, sessions){
        sessions = sessions || self.sessions;

        var conf = {
            'eventname': config.data('eventname'),
            'urlroot': config.data('eventname'),
            'timezone': self.view_timezone,
            'location': config.data('location')
        };

        var myWindow = window.open('', '', 'width=800, height=600');
        var cssStyles = '';
        $('link[rel="stylesheet"]').each(function(){
            if (this.sheet) {
                cssStyles += '<link rel="stylesheet" href="{href}">'.replace('{href}', this.sheet.href);
            }
        });
        var openDoc = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">' + cssStyles +
         '<style>' +
         '    body { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; background: #fff!important; max-height: 100%!important; height: auto!important; padding-bottom: 0!important; }' +
         '    .session-row { border-bottom: solid 1px #CCCCCC; position: relative; } ' +
         '    .session-date { width: 90px; text-align: right; position: absolute; left: 5px; padding-top: 12px; } '+
         '    .session-info { margin-left: 100px; padding: 12px; margin-bottom: 12px;}' +
         '    .date-row { font-weight: bold; font-size: 1.1em; text-align: center; padding: 8px; 4px; margin-bottom: 12px; border-bottom: solid 3px #DDDDDD; border-top: solid 3px #DDDDDD; }' +
         '</style>' +
        '<title>' + conf.eventname + ' - My Schedule' + '</title></head><body>';

        var closeDoc = '</body></html>';

        myWindow.document.write(openDoc + self.getSessionsForPrint({ config: conf, sessions: sessions }) + closeDoc);

        setTimeout(function(){
            myWindow.print();
        }, 500);
    };

     self.requireLoginModal = function(session, action, message){
        var next_url = encodeURIComponent(window.location.href + '&action=' + action + '&session-id='+session.id);
        var redirect_url = '../private/login?next=' + next_url;

        var modalHtml =
            '<div class="modal sessions-modal" tabindex="-1" role="dialog">' +
              '<div class="modal-dialog" role="document">' +
                '<div class="modal-content">' +
                  '<div class="modal-header">' +
                    '<button type="button" class="close" data-dismiss="modal" aria-label="Close">' +
                      '<i class="fa fa-times fa-lg" aria-hidden="true"></i>' +
                    '</button>' +
                    '<h3 class="modal-title"><i class="fa fa-fw fa-sign-in" aria-hidden="true"></i> Login Required</h3>' +
                  '</div>' +
                  '<div class="modal-body">' +
                    '<p>' + message + '</p>' +
                  '</div>' +
                  '<div class="modal-footer">' +
                    '<button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel</button>' +
                    '<button type="button" class="btn btn-primary confirm-btn" data-dismiss="modal">Continue</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';
            var modalObj = $(modalHtml);

            modalObj.on('show.bs.modal', function (event) {
                var modal = $(this);

                modal.find('.confirm-btn').on('click', function (){
                    window.location.href = redirect_url;
                });
            });

            modalObj.modal();
    };

    self.setOnClickHandler = function(elem, session){
        if (!self.enableDetailView) {
            elem.popover({
                container: 'body',
                placement: 'bottom',
                title: function () {
                    return self.buildPopoverTitle(session);
                },
                html: true,
                trigger: 'focus',
                delay: {show: "1000"},
                content: function () {
                    return self.buildSessionDetails(session);
                }
            }).on("mouseenter", function () {
                var _this = this;
                _this.timer = setTimeout(function () {
                    var hovered = $(_this).parent().find('.session-card:hover');
                    if (hovered.length === 1 && hovered.is($(_this))) {
                        $(_this).popover("show");
                    }
                }, 1000);
                $(".popover").on("mouseleave", function () {
                    $(_this).popover('hide');
                });
            }).on("mouseleave", function () {
                var _this = this;
                setTimeout(function () {
                    if (!$(".popover:hover").length) {
                        $(_this).popover("hide");
                    }
                }, 300);
            }).on("click", function () {
                var _this = this;
                var hovered = $(_this).parent().find('.session-card:hover');
                if (hovered.length === 1 && hovered.is($(_this))) {
                    $(_this).popover("show");
                }
            })
                .data('bs.popover')
                .tip()
                .addClass('session-details-popover');
        }

        elem.find('.favor-session-btn').on('click', function(){
            var bookBtn = $(this);
            var message = session.is_favourite ? 'Removed from Personal Schedule' : 'Added to Personal Schedule';

            // check for logged in user
            if (isAuthenticated){
                callAjax(session.book_url, 'POST', JSON.stringify({action: 'favourite'}), function(resp){
                    session.is_favourite = resp.is_favourite;

                    self._updateSessionState(elem, session);
                    bookBtn.find('i').replaceWith(self._getBookIconHTML(session, 'fav'));
                }, null, null, message);
            }
            else {
                self.requireLoginModal(session, 'favourite', 'In order to add a session to your personal schedule please login or create an account');

            }
        });

        elem.find('.book-session-btn').on('click', function(){
            // do not allow book fully booked session
            if (!session.is_booked && session.fully_booked){
                return false;
            }

            var bookBtn = $(this);
            var message = 'Are you sure you want to ' + (session.is_booked ? 'cancel booking for ' : 'book session ') + session.name;

            var modalHtml = '<div class="modal sessions-modal" tabindex="-1" role="dialog">' +
                  '<div class="modal-dialog" role="document">' +
                    '<div class="modal-content">' +
                      '<div class="modal-header">' +
                        '<button type="button" class="close" data-dismiss="modal" aria-label="Close">' +
                          '<span aria-hidden="true">&times;</span>' +
                        '</button>' +
                        '<h3 class="modal-title">Booking confirmation</h3>' +
                      '</div>' +
                      '<div class="modal-body">' +
                        '<p>' + message + '?</p>' +
                      '</div>' +
                      '<div class="modal-footer">' +
                        '<button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel</button>' +
                        '<button type="button" class="btn btn-primary confirm-btn" data-dismiss="modal">Yes</button>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                '</div>';

            // check for logged in user
            if (isAuthenticated){
                var modalObj = $(modalHtml);
            }
            else {
                self.requireLoginModal(session, 'book', 'In order to book a session please login or create an account');
            }

            modalObj.on('show.bs.modal', function (event) {
                var modal = $(this);

                modal.find('.confirm-btn').on('click', function (){
                    var message = (session.is_booked ? 'You have removed Session ' : 'You have booked Session ') + session.name;

                    callAjax(session.book_url, 'POST', JSON.stringify({action: 'book'}), function(resp){
                        session.is_booked = resp.is_booked;
                        session.fully_booked = resp.fully_booked;

                        self._updateSessionState(elem, session);
                        bookBtn.find('i').replaceWith(self._getBookIconHTML(session, 'book'));
                    }, function (response){
                        notificationManager.error('Sorry, this session is fully booked');
                        session.fully_booked = true;
                    }, null, message);
                });
            });

            modalObj.modal();
        });

        // build session info for .ics and do download
        elem.find('.download-single-session').on('click', function(){
            pageSchedules[scheduleIndex].exportSelectedSessionICS([session]);
        });

        // build session info for .ics download and add to selection
        elem.find('.check-for-download').on('click', function(){
            var isSelected = $(this).prop('checked');
            pageSchedules[scheduleIndex].handleDownloadSelection(session.id, isSelected, session)
        });

        elem.find(".add-to-download")
            .on('mouseover', function(e) {
                e.stopPropagation();
            })
            .on('mouseout', function(e) {
                return false;
            })
            .on('click', function(e){
                e.stopPropagation();
            });

    };


    // check box to add to sessions for downloading to ics
    self._getSelectForDownload = function(session){
        var isSelected = _.has(downloadSessions, session.id);
        var addChecked = isSelected ? 'checked="true"' : '';
        return '<span class="add-to-download"><a href="javascript:void(0);" title="Download this session" class="download-single-session"><i class="fa fa-download"></i></a>&nbsp;&nbsp;<input type="checkbox" class="check-for-download" ' + addChecked + '/></span>';
    };

    self._updateSessionState = function(elem, session){
        // hide if session is not booked or favourite in personal schedule
        if (session.is_personal_schedule && !session.is_booked && !session.is_favourite){
            elem.fadeOut("slow");
        }
    };
	
	self._getTimeSiblingCount = function(inSession) {
  		let similarObjects = 0;

  		// Iterate over the nested arrays
  		self.agendas.forEach(function(agenda) {
    		// Iterate over the objects in each array
    		agenda.days.forEach(function(day) {
    			// Iterate over the objects in each array
    			day.sessions.forEach(function(session) {
      			// Check if the object's time parameter matches the target time
					if (session.start === inSession.start) {
						similarObjects++;
					}
    			});
    		});
    	});

  		return similarObjects;
	};
	
	self._getSBSClasses = function(session) {
	    var siblingCount = self._getTimeSiblingCount(session);
        if (siblingCount > 1) {
            var cardWidth = 0;
            if (siblingCount >= self.maxCols) {
                cardWidth = parseInt(100 / self.maxCols);
            } else {
                cardWidth = parseInt(100 / siblingCount);
            }
            return 'evSessSBS evSessSBS-' + cardWidth;
        }
        return '';
	}
	
    self._appendSessionCard = function(container, template, session, attrs){
        var customClass = '';
        if (session.is_personal_schedule){
            if (session.is_speaker || session.is_org_admin){ customClass = 'speaker-session'; }
            if (!session.session_bookable){ customClass = 'break-session'; }
        }
        if (self.enableDetailView){ customClass += ' detail-view'; }
        if (self.sbs_sessions) {
            customClass += ' ' + self._getSBSClasses(session);
        };
        customClass += ' agenda-'+ self.slugify(session.agenda_name);
        var sessionCard = self.getDiv('session-card ' + customClass).append(template);
        attrs = attrs || {};
        attrs.id = 'ev-session-' + session.id;

        if (session.color){
            if (!attrs.style){
                attrs.style = '';
            }
            attrs.style += 'background: ' + 'linear-gradient(' + self.shadeColor(session.color, 0.8) +',' + self.shadeColor(session.color, 0.7) + ')';
        }
        attrs.onclick = 'void(0);'; // mobile handler

        sessionCard.attr(attrs);

        self.setOnClickHandler(sessionCard, session);
        container.append(sessionCard);
    };

    self._appendSessionRow = function(container, sessions, colName){
        if (sessions.length) {
            var bodyRow = self.getDiv('clearfix location-view-row');
            bodyRow.append(self.getDiv('location-col').html(colName));
            var sessionContainer = self.getDiv('sessions-col ' + self.sessionPlaceholderCssClass);
            bodyRow.append(sessionContainer);

            _.forEach(sessions, function(s){
                var template = self.getSessionTemplate(s);

                self._appendSessionCard(sessionContainer, template, s);
                container.append(bodyRow);
            });

            container.append(bodyRow);
        }
    };

    self.appendSessions = function(placeholder, sessions, rangeGridIndex) {
        self.calcSessionWidth(sessions);

        sessions.forEach(function (session) {
            // create a session key to lookup the session index on the timeline
            // time is decimal
            // e.g. 2019-10-09|13.75 = 13:45 = 1:45pm
            var sKey = session.startDate + '|' + session.startTime;

            var minDiff = 0;
            // if session time is on a 15min period (x, x.25, x.50, x.75) we will have a key match
            // otherwise we need to find nearest 15min slot and calc mins diff
            if (!rangeGridIndex[sKey]) {
                var nearestHour = Math.floor(session.startTime); // get just the hour
                var minsDec = +("0." + (session.startTime + "").split('.')[1]); // get just the decimal mins
                var mins = minsDec * 60; // convert to minutes
                var by15 = Math.floor(mins / 15); // see how many 15min periods fit
                var minDiff = Math.round(mins % 15); // get remaining mins for offset
                sKey = session.startDate + '|' + (nearestHour + (by15 > 0 ? ((by15*15)/60) : 0)); // use nearest 15 for key time
            }
            var top = self.getCardTopPosition(rangeGridIndex[sKey], minDiff); // get px offset from top for index in timeline grid

            var height = self.getCardHeight(session.endTime - session.startTime);
            var left = 1;
            var width = session.width - left * 2;

            var sessionAttr = {style: 'top: ' + (top - 2) + 'px; height: ' + height + 'px; ' + 'width: ' + width + '%; left: ' + left + '%; margin-left: ' + session.offset + '%;'};
            var template = self.getSessionTemplate(session);

            self._appendSessionCard(placeholder, template, session, sessionAttr);
        });
    };

    self.buildLocationView = function(){
        var wrapper = self.getDiv(self.schedulerContainerCssClass);
        var container = self.getDiv('location-view ' + self.schedulerContainerCssClass + '-body').appendTo(wrapper);

        var header = self.getDiv('clearfix location-header');
        header.append(self.getDiv('location-col').html('Locations'));
        header.append(self.getDiv('sessions-col').html('Sessions'));

        container.append(header);

        var locations = self.getScheduleLocations();

        _.forEach(locations, function(l){
            var l_sessions = self.sessions.filter(function (s) { return s.location === l && s.filtered === false; });

            self._appendSessionRow(container, l_sessions, l);
        });

        return wrapper;
    };

    /**
     * Sort an array of time string
     *  e.g. ["2:00 pm", "2:25 pm", "2:30 pm", "3:00 pm", "3:30 pm"...]
     */
    function to24hr(amPmTime){
        var tm = amPmTime.split(' ');
        var time = tm[0].split(':');
        var hh = parseInt(time[0]);
        var ampm = tm[1];
        if (ampm === 'pm' && hh < 12){ hh = hh + 12; }
        if (ampm === 'am' && hh === 12){ hh = hh - 12; }
        if (hh < 10 ){ hh = '0'+hh; }
        return hh + ':' + time[1];

    }
    function timeSort(x, y){
        var xTm = to24hr(x);
        var yTm = to24hr(y);
        if (xTm < yTm) { return -1; }
        if (xTm > yTm) { return 1; }
        return 0;
    }

    self.buildCompactView = function(){
        var wrapper = self.getDiv(self.schedulerContainerCssClass);
        var container = self.getDiv('compact-view ' + self.schedulerContainerCssClass + '-body').appendTo(wrapper);

        var header = self.getDiv('clearfix location-header');
        header.append(self.getDiv('location-col').html('Time'));
        header.append(self.getDiv('sessions-col').html('Sessions'));

        container.append(header);

        // unique session start times
        var startTimes = _
            .chain(self.sessions)
            .filter(function(s){
                return s.filtered === false;
            })
            .map(function(s){
                return s.startSort;
            })
            .uniq()
            .value();
        startTimes.sort(timeSort);

        _.forEach(startTimes, function(st){
            var sessions = _.sortBy(self.sessions.filter(function (s) { return s.startSort === st && s.filtered === false; }), ['', 'location', 'agenda_name', 'name']);
            // extract the view string from the sort string e.g. 201905130715|07:15 pm
            var tzStr = self.getSessionZZ();
            var slotTime = '<div class="tm">' + st.split('|')[1] + '</div>' + (tzStr ? '<div class="tz">' + tzStr + '</div>': '');
            self._appendSessionRow(container, sessions, slotTime);
        });

        return wrapper;
    };

    self.buildDateView = function (schedulerEl) {
        // Add schedule
        var scheduleEl = self.getDiv(self.schedulerContainerCssClass);

        var scheduleTimelineEl = self.getDiv(self.schedulerContainerCssClass + '-timeline');
        var scheduleBodyEl = self.getDiv(self.schedulerContainerCssClass + '-body' + ' date-view');

        self.getDiv('timeline-header').appendTo(scheduleTimelineEl);

        var gridColumnElement = self.getDiv('column-container');
        var rangeDates = self.calcScheduleTimeRange(self.sessions);
        var rangeGrid = {};

        var cellIdx = 0;
        _.forEach(rangeDates, function(range){

            for (var i = range.startTime; i < range.endTime; i = i + 0.25) {
                // Populate timeline
                var cellTime = self.toTimeString(i);
                self.getDiv('timeline-cell').text(cellTime).appendTo(scheduleTimelineEl);
                self.getDiv('timeline-cell').appendTo(scheduleTimelineEl);

                // build a key looup so that the vertical timeline, which could cross date lines, is indexed
                // a session can be easily placed on the timeline by index DATE|TIME
                var cellKey = range.date + '|' + i; //cellTime.trim();
                rangeGrid[cellKey] = cellIdx;

                gridColumnElement.append(self.getDiv(self.cellCssClass));
                gridColumnElement.append(self.getDiv(self.cellCssClass));
                cellIdx += 1;
            }
        });

        scheduleEl.append(scheduleTimelineEl);
        scheduleEl.append(scheduleBodyEl);
        scheduleEl.append(self.getDiv('clearfix'));

        var headers = self.getScheduleLocations();
        var colWidth = 100 / headers.length;

        // Populate grid
        for (var j = 0; j < headers.length; j++) {
            var el = gridColumnElement.clone();
            var placeholder = self.getDiv(self.sessionPlaceholderCssClass);

            self.appendSessions(placeholder, self.sessions.filter(function (t) { return headers.indexOf(t.location) === j && t.filtered === false; }), rangeGrid);

            el.width(colWidth + '%');
            el.prepend(placeholder);
            el.prepend(self.getDiv('column-header').text(headers[j]));
            el.appendTo(scheduleBodyEl);
        }

        // columns drag events
        scheduleBodyEl.on({
          mouseup: function(e) { self.mx = 0; },
          mouseleave: function(e) { self.mx = 0; },
          mousemove: function(e) { if (self.mx) { this.scrollLeft = this.sx + self.mx - (e.pageX - this.offsetLeft); }; },
          mousedown: function(e) { this.sx = this.scrollLeft; self.mx = e.pageX - this.offsetLeft; }
        });

        scheduleBodyEl.hover(function(e) {
            var columns = $(this).find('.column-container');
            $(this).css('cursor', $(this).width() < columns.length * columns.width() ? 'move' : 'default');
        });

        return self.appendDateViewNavigation(scheduleEl, scheduleBodyEl);
    };

    self.appendDateViewNavigation = function(scheduleEl, scheduleBodyEl){
        var navEl = self.getDiv('schedule-navigation');
        var leftNav = self.getDiv('pull-left nav-prev').append('<a href="javascript:void(0)" class="next-nav"><i class="fa fa-arrow-left"></i> Prev</a>');
        var rightNav = self.getDiv('pull-right nav-next').append('<a href="javascript:void(0)" class="next-nav">Next <i class="fa fa-arrow-right"></i></a>');

        navEl.append(leftNav);
        navEl.append(rightNav);
        navEl.append(self.getDiv('clearfix'));

        leftNav.on('click', function(e){
            var colWidth = scheduleBodyEl.find('.column-container').width();
            var scroll = scheduleBodyEl.scrollLeft();
            var val = scroll - Math.floor(scroll / colWidth) * colWidth;

            scheduleBodyEl.scrollLeft(scroll - (val > 0 ? val : colWidth));
        });

        rightNav.on('click', function(e){
            var colWidth = scheduleBodyEl.find('.column-container').width();
            var scroll = scheduleBodyEl.scrollLeft();
            var val = Math.ceil(scroll / colWidth) * colWidth - scroll;

            scheduleBodyEl.scrollLeft(scroll + (val > 0 ? val : colWidth));
        });

        var result = self.getDiv();
        result.append(navEl).append(scheduleEl);

        return result;
    };

    self.getDiv = function (divClass) {
        var div = $('<div></div>').clone();

        if(divClass){
            div.addClass(divClass);
        }

        return div;
    };

    self.getScheduleLocations = function() {
        var locations = [];

        _.forEach(self.sessions, function (s) {
            if(s.location) {
                var location = _.find(locations, {'name': s.location});

                if (location){
                    location.duration += s.endTime - s.startTime;
                    if (s.startTime < location.start){
                        location.start = s.startTime;
                    }
                }
                else{
                    locations.push({name: s.location, duration: s.endTime - s.startTime, start: s.startTime});
                }
            }
        });

        var pad = '00000';
        //locations = _.sortBy(locations, function(l) { return (pad + (24 - l.duration).toFixed(2)).slice(-pad.length) + "_" + (pad + (l.start).toFixed(2)).slice(-pad.length) + "_" + l.name });
        locations = _.sortBy(locations, function(l) { return l.name.toLowerCase();});
        return _.map(locations, 'name');
    };

    self.buildTopicsString = function(topics){

        return _.map(topics, function (t) {
            var name = self.topicStyle === 'full' ? t.name : t.abbr;
            return '<span class="ev-schedule-topic t-' + t.abbr.toLowerCase() + '" style="color: ' + t.text_color + '; background-color: ' + t.back_color + '">' + name + '</span>';
        });
    };

    self.getHtml = function(){
        _.forEach(self.agendas, function (a) {
            _.forEach(a.days, function (d) {
                _.forEach(d.sessions, function (s) {
                    var start = self.getViewTimeMoment(s.start);
                    var end = self.getViewTimeMoment(s.end);

                    s.startTime = self.extractHours(start.format('YYYY-MM-DD HH:mm:ss'));
                    s.endTime = self.extractHours(end.format('YYYY-MM-DD HH:mm:ss'));

                    s.startDate = self.extractHours(start.format('YYYY-MM-DD HH:mm:ss'));
                    s.topic_string = self.buildTopicsString(s.topics).join('');
                    s.startDate = start.format('YYYY-MM-DD');
                    s.startTimeString = start.format('h:mm a');
                    s.endTimeString = end.format('h:mm a');
                    s.startDateString = start.format('ddd Do');
                    s.startSort = start.format('YYYYMMDDHHmm|h:mm a');
                    s.endSort = end.format('YYYYMMDDHHmm|h:mm a');
                    s.title = s.startTimeString + ' - ' + s.endTimeString;

                    self.sessions.push(s);

                });
            });
        });

        // no sessions - return empty div
        if(!self.sessions.length){
            return '<div class="no-sessions-box">No sessions for this day</div>';
        }

        self.sessions = _.sortBy(self.sessions, 'startSort');

        if (self.view === 'location'){
            return self.buildLocationView();
        }

        if (self.view === 'compact'){
            return self.buildCompactView();
        }

        // build scheduler html
        return self.buildDateView();
    };

    self.showNavigation = function(container){
        if (self.view === 'date'){
            var bodyWidth = container.find('.' + self.schedulerContainerCssClass + '-body').width();
            var columns = container.find('.column-container');

            if(columns.length > 0 && bodyWidth < (columns.length * columns.width() - 5)){
                container.find('.schedule-navigation').show();
            }
            else{
                container.find('.schedule-navigation').hide();
            }
        }
    };
    /*
    self.trimSessionNames = function (container){
        _.forEach(container.find('.session-card'), function(card){
            scard = $(card);
            var sname = scard.find('.session-name a');
            var chars = sname.text().split('');
            var maxHeight = scard.height() - 20;

            _.forEach(scard.find('.session-template').children('div:not(.name-template):not(.book-icons)'), function(el){
                maxHeight -= $(el).outerHeight(true);
            });
            maxHeight = maxHeight < 0 ? 0 : maxHeight;

            sname.text('');
            var removeLast = false;
            var lines = 0;

            _.forEach(chars, function(ch){
                var nameHeight = sname.height();

                if (nameHeight <= maxHeight || lines === 1){
                    sname.text(sname.text() + ch);

                    // height changed
                    if (nameHeight !== sname.height()){
                        lines++;
                    }
                }
                else{
                    removeLast = true;
                }
            });

            if (removeLast){
                var continueChars = '...';
                chars = sname.text().split('');
                sname.text(chars.splice(0, chars.length - (continueChars.length + 1)).join('') + continueChars);
            }

            var topicsDiv = scard.find('.topic-list');
            var topicsPadding = scard.height() - scard.find('.session-template').outerHeight(true) - topicsDiv.outerHeight(true);
            if (topicsPadding < 0){
                topicsDiv.css('position', 'relative');
            }
        });
    }
    */

    self.displaySchedule = function(container){
        container.empty().append(self.getHtml());

        self.showNavigation(container);
        // deprecated in favour of CSS solution due to firefox bug
        // self.trimSessionNames(container);
    }
});


var scheduleBuilder = (function (elem, model, idx){
    var self = this;

    self.agendas = model.agendas;
    self.index = idx;
    self.icsDownload = model.ics_download;
    self.detailView = model.detail_view;
    self.userFullname = model.user_fullname;
    self.viewEnvironment = model.view_environment;
    self.agendaView = elem.find('.view-switcher');
    self.scheduleContainer = elem.find(".schedule-container");
    self.filtersContainer = elem.find(".schedule-filters");
    self.keysActionsContainer = elem.find(".keys-actions");
    self.daySelector = '.day-select-btn';
    self.activeDaySelector = self.daySelector + '.active';
    self.tzLocalSelector = '.toggle-local';
    self.tzViewSelector = '.toggle-view';
    self.tzToggleButtonSelector = '.tz-toggle';

    self.speakerFilter = elem.find(".speaker-filter");
    self.sponsorFilter = elem.find(".sponsor-filter");
    self.exhibitorFilter = elem.find(".exhibitor-filter");
    self.topicsFilter = elem.find(".topics-filter");
    self.locationsFilter = elem.find(".locations-filter");
    self.sessionNameFilter = elem.find(".session-name-filter");
    self.daySwitcher = elem.find(".day-switcher");
    self.myScheduleLink = elem.find('.my-schedule-link');
    self.icsExportButton = elem.find('.ics-export-button');
    self.icsDlCount = elem.find('.download-count');
    self.icsExportAll = elem.find('.btn-ics-export-all');
    self.icsExportSelected = elem.find('.btn-ics-export-selected');
    self.icsClear = elem.find('.btn-ics-clear');
    self.printSchedule = elem.find('.btn-print-schedule');
    self.selectedDayId = null;
    self.currentView = null;
    self.filterLookups = {};

    self.event_timezone = model.event_timezone;
    self.user_timezone = moment.tz.guess();
    self.timezone_view_type = model.timezone_view_type;
    self.timezone_show_info = (self.viewEnvironment === 'Schedule') ? 'all' : model.timezone_show;
    self.timezone_alt = model.timezone_alt;
    self.timezone_toggle = (self.viewEnvironment === 'Schedule') ? 'true' : model.timezone_toggle;

    if (self.timezone_view_type === 'alt' && !moment.tz.zone(self.timezone_alt)){
        console.error('Ivalid timezone specified:', self.timezone_alt, ' >> Defaulting to event zone: ', self.event_timezone);
    }

     // show loader after showLoaderAfter time
    var loaderTimer = setTimeout(function(){
        elem.parent().find('.schedule-loader').show();
    }, showLoaderAfter);

    self.setViewTimezone = function(tz, init){
        if (tz){
            self.view_timezone = tz;
        }
        else if (self.timezone_view_type === 'alt' && moment.tz.zone(self.timezone_alt)){
            self.view_timezone = self.timezone_alt;
        }
        else if (self.timezone_view_type === 'user') {
            self.view_timezone = self.user_timezone;
        }
        else {
            self.view_timezone = self.event_timezone; // default to event tz
        }
        
        // find first item in schedule
        var firstDate = null;
        if (self.agendas[0].days[0].sessions[0]){
            firstDate = self.agendas[0].days[0].sessions[0].start;
        }
        else {
            _.forEach(self.agendas, function(agenda){
                if (agenda.days.length && agenda.days[0].length && agenda.days[0].sessions.length){
                    firstDate = agenda.days[0].sessions[0].start;
                }
                else {
                    return false;
                }
            });
        }

        
        // tz sub divisions e.g. America/New_York -> EST or EDT
        self.tzUserZZ = moment(firstDate).tz(self.user_timezone).format('zz');
        self.tzViewZZ = moment(firstDate).tz(self.view_timezone).format('zz');

        if (init){
            // set localtimezone in selector
            var userTZ = elem.find(self.tzLocalSelector);
            var userTZval = userTZ.find('.tzval');
            if (self.user_timezone !== self.view_timezone){
                userTZval.text(self.user_timezone + ' (' + self.tzUserZZ + ')');
                userTZval.data('tz', self.user_timezone);
                userTZ.show();
            }
            else {
                userTZ.hide();
            }

            // set the timezone view
            var viewTZval = elem.find(self.tzViewSelector + ' .tzval');
            viewTZval.text(self.view_timezone + ' (' + self.tzViewZZ + ')');
            viewTZval.data('tz', self.view_timezone);
        }
    }

    self.rebuildShedule = function(dayId, view){
        var agendas = self.filterSessions(self.agendas, dayId);
        view = view ? view : self.agendaView.val();
        
        
        var viewConfig = {
            'topic_style': model.topic_style,
            'selected_day_id': self.selectedDayId,
            'ics_download': self.icsDownload,
            'view_environment': self.viewEnvironment,
            'show_booking_icons': model.show_booking_icons,
            'show_favourite_icons': model.show_favourite_icons,
            'user_fullname': self.userFullname,
            'enable_detail_view': self.detailView && (view === 'compact' || view === 'location'),
            'view_timezone': self.view_timezone,
            'view_timezone_zz': self.tzViewZZ,
            'event_timezone': self.event_timezone,
            'timezone_show_info': self.timezone_show_info,
            'sbs_sessions': model.sbs_sessions
        };

        self.currentView = new scheduleViewBuilder(
            view,
            agendas,
            self.scheduleContainer,
            self.index,
            viewConfig
         );

        // display Schedule
        self.currentView.displaySchedule(self.scheduleContainer);
        if (model.sbs_sessions) {
            $('.evSessSBS').matchHeight();
        }
    };

    /* ics */

    // build full URL given a realtive ink to a node
    self.getFullURL = function(relativeLink){
         var protoDomain = window.location.origin;
         var pathParts = window.location.pathname.split('/');
         return [protoDomain, pathParts[1], pathParts[2], relativeLink.replace('../', '')].join('/');
    };

    // remove all html tags and replace p with newlines
    self.cleanHTML = function(htmlStr){
        var html = $('<div>' + htmlStr + '</div>');
        html.find("p").each(function(){
        	$(this).replaceWith( $(this).text() + "\n\n" );
        });
        html.find("li").each(function(){
        	$(this).replaceWith( '- ' + $(this).text() + "\n" );
        });
        return html.text();
    };

    // export selected sessions
    self.exportSelectedSessionICS = function(sessions){
        var keyData = self.icsExportButton;
        var eventName = keyData.data('eventname');
        var urlRoot = keyData.data('urlroot');

        var post_data = [];

        _.forEach(sessions, function(session){
            role = '';
            if (session.is_speaker){
                role = '[SPEAKING] ';
            }
            else if (session.is_org_admin) {
                role = '[ADMIN] ';
            }
            var subject = role + session.name;

            post_data.push({
                'uuid': session.id,
                'eventname': eventName,
                'title': subject,
                'description': self.cleanHTML(session.description),
                'location': session.location,
                'startdate': moment(session.start).format('YYYY-MM-DDTHH:mm:ss'), //moment(session.start).tz(self.view_timezone).format('YYYY-MM-DDTHH:mm:ss'),
                'enddate': moment(session.end).format('YYYY-MM-DDTHH:mm:ss'), //moment(session.end).tz(self.view_timezone).format('YYYY-MM-DDTHH:mm:ss'),
                'url': self.getFullURL(session.link),
                'timezone': self.event_timezone //keyData.data('timezone') || 'Europe/London',
            })
        });
        scheduleUtils.getIcalDownload(urlRoot, { 'events': post_data });
    };
    // return number of currently selected sessions
    self.sessionSelectionCount = function(){
        return _.keys(downloadSessions).length;
    };
    // update counter of selected sessions
    self.setDownloadCount = function(){
        var count = _.keys(downloadSessions).length;
        self.icsDlCount.html('('+count+')');
    };

    // update UI to reflect sessions selected for export to ics
    self.handleDownloadSelection = function(sessionId, isSelected, sessionInfo){
        if (isSelected){
            downloadSessions[sessionId] = sessionInfo;
        }
        else {
            delete downloadSessions[sessionId];
        }
        self.setDownloadCount();
    };

    self.icsExportSelected.css('cursor','pointer');
    // download selected sessions to ical .ics file
    self.icsExportSelected.on('click', function(event, el) {
        if (self.sessionSelectionCount()) {
            self.exportSelectedSessionICS(_.values(downloadSessions));
        }
    });
    // download sessions in view to ical .ics file
    self.icsExportAll.on('click', function(event, el) {
        self.exportSelectedSessionICS(self.currentView.sessions);
    });


    // clear selected sessions
    self.icsClear.on('click', function(event, el) {
        if (self.sessionSelectionCount()) {
            downloadSessions = {};
            self.setDownloadCount();
            self.rebuildShedule();
        }
    });

    /* -- end ics */

    self.addFilterItems = function(source, target){
        _.forEach(source, function (c) {
            var existing = _.filter(target, function(i) { return i.id === c.id;});

            if(existing.length === 0){
                target.push(c);
            }
        });
    };

    self.getSelectedDay = function(selector){
        var daySelector = selector ? selector : self.activeDaySelector;

        self.selectedDayId = elem.find(daySelector).find('input').data('day-id');
        return self.selectedDayId;
    };

    self.isSessionVisible = function(s){
         return s.is_published && (!s.is_personal_schedule || !s.session_bookable || s.is_speaker || s.is_favourite || s.is_booked || s.is_org_admin);
    };

    self.saveFilter = function(filterName, value){
        if (value){
            sessionStorage.setItem(filterName, JSON.stringify(value));
        }
    };

    self.getSavedFilter = function(filterName){
        var filterValueStr = sessionStorage.getItem(filterName);
        return JSON.parse(filterValueStr);
    };

    self.filterSessions = function(agendas, dayId){
        var result = [];
        var filters = {
            'speakers': self.speakerFilter.find('select').val(),
            'sponsors': self.sponsorFilter.find('select').val(),
            'exhibitors': self.exhibitorFilter.find('select').val(),
            'topics': self.topicsFilter.find('select').val(),
            'locations': self.locationsFilter.find('select').val()
        };

        var sessionName = self.sessionNameFilter.find('input').val();
        dayId = dayId ? dayId : self.getSelectedDay();

        // store filter settings sessionStorage
        _.forEach(_.keys(filters), function(filterName){
            if (filters[filterName] && filters[filterName].length){
                scheduleUtils.updateURL(filterName+'~'+self.index, filters[filterName].join(','));
                self.saveFilter(filterName, filters[filterName]);
            }
        });

        // match search string in fields from collaborators
        var searchCollaborators = function(fields, matchString, sessionCollabs){
            var matched = _.filter(sessionCollabs, function(c){
                var matchThis = false;
                _.forEach(fields, function(field){
                    if (c[field] && c[field].toLowerCase().indexOf(matchString.toLowerCase()) !== -1){
                        matchThis = true;
                    }
                });
                return matchThis;
            });
            return matched.length;

        };

        _.forEach(agendas, function (a) {
            var agenda = $.extend({}, a);
            var days = [];

            _.forEach(a.days, function (day) {
                if (dayId && day.day_string !== dayId && dayId !== 'ALL'){
                    return;
                }

                var sessions = [];
                _.forEach(day.sessions, function (s) {
                    s.filtered = false;

                    if (filters.speakers && filters.speakers.length > 0 && _.intersection(filters.speakers, _.map(s.speakers, 'id')).length === 0){
                        s.filtered = true;
                    }

                    if (filters.sponsors && filters.sponsors.length > 0 && _.intersection(filters.sponsors, _.map(s.sponsors, 'id')).length === 0){
                        s.filtered = true;
                    }

                    if (filters.exhibitors && filters.exhibitors.length > 0 && _.intersection(filters.exhibitors, _.map(s.exhibitors, 'id')).length === 0){
                        s.filtered = true;
                    }

                    if (filters.topics && filters.topics.length > 0 && _.intersection(filters.topics, _.map(s.topics, 'id')).length === 0){
                        s.filtered = true;
                    }

                    if (filters.locations && filters.locations.length > 0 && _.intersection(filters.locations, [s.location]).length === 0){
                        s.filtered = true;
                    }

                    // filter on search text
                    if (sessionName){
                        var sName = (s.name || '').toLowerCase();
                        var sType = (s.type || '').toLowerCase();
                        var sDesc = (s.description || '').toLowerCase();
                        sessionName = sessionName.toLowerCase();

                        // search in name and org
                        var sessionCollabs = s.speakers.concat(s.sponsors).concat(s.exhibitors);
                        var foundNameOrg = searchCollaborators(['name', 'org'], sessionName, sessionCollabs);

                        if (
                            sName.indexOf(sessionName) === -1 &&
                            sType.indexOf(sessionName) === -1 &&
                            sDesc.indexOf(sessionName) === -1 &&
                            !foundNameOrg
                            ){
                                s.filtered = true;
                        }
                    }
                    if (self.isSessionVisible(s)){
                        sessions.push(s);
                    }
                });

                var newDay = $.extend({}, day);
                newDay.sessions = sessions;
                days.push(newDay);
            });

            agenda.days = days;
            result.push(agenda);
        });

        return result;
    };

    self.buildTopicsKey = function(topics){
        var topicsKey = self.keysActionsContainer.find('.topics-key');

        _.forEach(_.sortBy(topics, 'name'), function (topic) {
            var abbrBlock = '<span class="topic-key"><span class="ev-schedule-topic t-'+ topic.abbr.toLowerCase() +'" style="color: '+topic.text_color+'; background-color: '+topic.back_color+';">&nbsp;'+topic.abbr+'</span><span class="topic-name t-' + topic.abbr.toLowerCase() + '">'+topic.name+'</span></span>';

            topicsKey.append($(abbrBlock));
        });
    };

    self.populateFilter = function(filterCtrl, items){
        var selectEl = filterCtrl.find('select');
        var filterName = selectEl[0].name;
        var topicsLookup = {};
        if(items.length){
            _.forEach(_.sortBy(items, [function (i) { return i.name.toLowerCase(); }]), function (item) {
                if (item.abbr){
                    topicsLookup[item.name] = item; // store in lookup for optionFormatter
                }
                selectEl.append($('<option>', { value: item.id, text: item.name }));

                if (!self.filterLookups[filterName]){
                    self.filterLookups[filterName] = {};
                }
                self.filterLookups[filterName][item.name] = item.id;
            });

            selectEl.change(function(){ self.rebuildShedule(null); });
            selectEl.fSelect({
                    placeholder: 'All',
                    optionFormatter: function(row){
                        return row;
                    }
            });
        }
        else{
            filterCtrl.hide();
        }
    };

    self.buildFilters = function(){
        var speakers = [];
        var sponsors = [];
        var exhibitors = [];
        var topics = [];
        var locations = [];

        _.forEach(self.agendas, function (a) {
            _.forEach(a.days, function (d) {
                _.forEach(d.sessions, function (s) {
                    if (self.isSessionVisible(s)){
                        self.addFilterItems(s.speakers, speakers);
                        self.addFilterItems(s.sponsors, sponsors);
                        self.addFilterItems(s.exhibitors, exhibitors);

                        if (s.location){
                            self.addFilterItems([{'id': s.location, 'name': s.location}], locations);
                        }

                    }
                    self.addFilterItems(s.topics, topics);
                });
            });
        });

        self.populateFilter(self.speakerFilter, speakers);
        self.populateFilter(self.sponsorFilter, sponsors);
        self.populateFilter(self.exhibitorFilter, exhibitors);
        self.populateFilter(self.topicsFilter, topics);
        self.buildTopicsKey(topics);
        self.populateFilter(self.locationsFilter, locations);
        self.sessionNameFilter.find('input').keyup(function(){ self.rebuildShedule(null); });
    };

    self.clearFilters = function () {
        // 1) Clear UI selections
        self.filtersContainer.find('.select-filter option:selected').each(function () {
            $(this).prop('selected', false);
        });
        self.filtersContainer.find(".select-filter .fs-dropdown .fs-options .fs-option").removeClass('selected');
        self.filtersContainer.find('.fs-label').html('All');
        self.sessionNameFilter.find('#sessionNameFilter').val('');
    
        // 2) Clear URL filter params but preserve view params
        var filterParams = ['speakers', 'sponsors', 'exhibitors', 'topics', 'locations'];
        filterParams.forEach(function (p) {
            scheduleUtils.updateURL(p + '~' + self.index, null);
            // also clear any saved filter state if you’re storing it
            sessionStorage.removeItem(p);
        });
    
        // 3) Rebuild with the *current* view-date/view-type still in the URL
        self.rebuildShedule(null);
    };

    self.buildDaysButtons = function(){
        var days = [];

        _.forEach(self.agendas, function(a){
            _.forEach(a.days, function(d){
                var visibleSessions = _.filter(d.sessions, function(s) { return self.isSessionVisible(s); });

                if(visibleSessions.length > 0){
                    d.day_string = moment(d.day).tz(self.view_timezone).format('YYYY-MM-DD');

                    var existingDay = _.find(days, {'day_string': d.day_string});
                    if(!existingDay){
                        d.names = [d.name];
                        days.push(d);
                    }
                    else{
                        existingDay.names.push(d.name);
                    };
                }
            });
        });

        days = _.sortBy(days, 'day');


        _.forEach(days, function(d, idx){
            var label = $('<label></label>').addClass('btn btn-secondary ' + self.daySelector.replace('.', '') + (idx === 0 ? ' active' : ''));
            var labelContent = '<input type="radio" data-day-id="' + d.day_string + '" autocomplete="off" /><div class="day-date">' + moment(d.day).format("ddd D, MMM") + '</div>';

            _.forEach(d.names, function(name){
                if (name) { labelContent += '<div class="day-name">' + name + '</div>'; }
            });

            label.html(labelContent);
            self.daySwitcher.append(label);
        });
        if (days.length > 1) {
            self.daySwitcher.append($('<label class="btn btn-secondary day-select-btn"><input type="radio" data-day-id="ALL" autocomplete="off">ALL</label>'));
        }
    };

    self.setMyscheduleUrl = function(viewType){
        // if authentivcated set my scheudle link
        if (self.myScheduleLink.length) {
            self.myScheduleLink.attr('href', '../private/my-schedule?view-type~0=' + viewType);
        }
    };

    // set the day and view type from url params
    self.setViewFromUrl = function(params){
        if(!params){ return; }
    
        var viewDate = params['view-date'] || null;
        var viewType = params['view-type'] || null;
    
        // day button
        elem.find(self.daySelector).each(function() {
            var date = $(this).find('input[data-day-id]').data('dayId');
            $(this).toggleClass('active', date === viewDate);
        });
    
        // view dropdown
        if (viewType) {
            elem.find(".view-switcher").val(viewType);
        }
    
        // param → selector map (note the singular classes)
        var filterMap = {
            speakers:   '.speaker-filter select',
            sponsors:   '.sponsor-filter select',
            exhibitors: '.exhibitor-filter select',
            topics:     '.topics-filter select',
            locations:  '.locations-filter select'
        };
    
        Object.keys(filterMap).forEach(function(key){
            if (params[key]) {
                var ids = decodeURIComponent(params[key]).split(',').map(String);
                var $sel = elem.find(filterMap[key]);
    
                if ($sel.length) {
                    // set native select value, then refresh UI
                    $sel.val(ids).trigger('change');
                    try { $sel.fSelect('reload'); } catch (e) {}
                }
            }
        });
    
        // rebuild with URL state
        self.rebuildShedule(viewDate, viewType);
    };

    // start init
    //--------------------------
    self.setViewTimezone(null, 'init');

    self.buildDaysButtons();

    elem.find('.btn-clear-filters').on('click', function(event, el){
        event.preventDefault();
        self.clearFilters();
    });

    // toggle the view timezone
    elem.find(self.tzToggleButtonSelector).on('click', function(event, el){
        if (self.timezone_toggle === 'true'){
            var zone = $(this).find('.tzval').data('tz');
            self.setViewTimezone(zone);
            self.rebuildShedule(null);
        }
    });


    elem.find(self.daySelector).on('click', function(event, el) {
        var viewDate = self.getSelectedDay(this);
        self.rebuildShedule(viewDate);
        scheduleUtils.updateURL('view-date~'+self.index, viewDate);
    });

    self.printSchedule.on('click', function(event, el){
        event.preventDefault();
        var keyData = self.icsExportButton;
        self.currentView.printSessions(keyData);
    });

    self.agendaView.change(function(){
        var viewType = $(this).val();
        self.rebuildShedule(null, viewType);
        scheduleUtils.updateURL('view-type~'+self.index, viewType);
        self.setMyscheduleUrl(viewType);
    });

    self.agendaView.val(model.view);
    self.buildFilters();
    
    setTimeout(function () {
        var vp = scheduleUtils.getViewParams();
        var mine = vp && vp[self.index];
        if (!(mine && (mine['view-date'] || mine['view-type'] ||
                       mine['speakers'] || mine['sponsors'] ||
                       mine['exhibitors'] || mine['topics'] || mine['locations']))) {
            var viewDate = self.getSelectedDay();
            self.rebuildShedule(viewDate, model.view);
            scheduleUtils.updateURL('view-type~' + self.index, model.view);
        }
    }, 300);
    

    elem.parent().find('.schedule-loader').hide();
    clearTimeout(loaderTimer);
    elem.show();

    self.setMyscheduleUrl(model.view);

});

$(document).ready(function () {
    var scheduleViewParams = scheduleUtils.getViewParams();

    _.forEach(sheduleModels, function(model, idx){
        var container = $('#' + model.id);
        pageSchedules[idx] = new scheduleBuilder(container, model, idx);
        if (scheduleViewParams && scheduleViewParams[idx]){
            pageSchedules[idx].setViewFromUrl(scheduleViewParams[idx]);
        }
    });

    // handle bookings or favourites which require login
    var bookParamNames = ['action', 'session-id', 'sidx'];
    var bookParams = scheduleUtils.getParams(bookParamNames);
    if (!_.isEmpty(bookParams)){
        var scheduleId = parseInt(bookParams['sidx']);
        var buttonElem = (bookParams['action'] === 'favourite') ? '.favor-session-btn' : '.book-session-btn';
        $('#ev-session-'+bookParams['session-id']).find(buttonElem).trigger('click');
        setTimeout(function(){
            _.forEach(bookParamNames, function(pname){
               scheduleUtils.updateURL(pname, null);
            });
        }, 100);
    }
    $('[data-toggle="popover"]').popover({ container: 'body' });
    
});
;
var imageExtensions = ["png", "jpeg", "jpg", "gif", "svg", "eps", "webp", "heic"]; //, "heif", "heic"
var templateStr = `<div class="qq-uploader-selector qq-uploader qq-gallery" qq-drop-area-text="No selected file"> 
    <div class="qq-upload-drop-area-selector qq-upload-drop-area" qq-hide-dropzone> 
        <span class="qq-upload-drop-area-text-selector"></span> 
    </div> 
    <div class="qq-upload-button-selector qq-upload-button"> 
        <div>Upload a file</div> 
    </div> 
    <span class="qq-drop-processing-selector qq-drop-processing"> 
        <span>Processing dropped files...</span> 
        <span class="qq-drop-processing-spinner-selector qq-drop-processing-spinner"></span> 
    </span> 
    <ul class="qq-upload-list-selector qq-upload-list" role="region" aria-live="polite" aria-relevant="additions removals"> 
        <li> 
            <span role="status" class="qq-upload-status-text-selector qq-upload-status-text"></span> 
            <div class="qq-progress-bar-container-selector qq-progress-bar-container"> 
                <div role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" class="qq-progress-bar-selector qq-progress-bar"></div> 
            </div> 
            <span class="qq-upload-spinner-selector qq-upload-spinner"></span> 
            <div class="qq-thumbnail-wrapper"> 
                <img class="qq-thumbnail-selector" qq-max-size="120" qq-server-scale> 
           </div> 
            <button type="button" class="qq-upload-cancel-selector qq-upload-cancel">X</button> 
            <button type="button" class="qq-upload-retry-selector qq-upload-retry"> 
                <span class="qq-btn qq-retry-icon" aria-label="Retry"></span> 
                Retry 
            </button> 
            <div class="qq-file-info"> 
                <div class="qq-file-name"> 
                    <a class="qq-upload-file-selector qq-upload-file" target="_blank" download></a> 
                </div> 
                <button type="button" class="qq-btn qq-upload-delete-selector qq-upload-delete"> 
                    <span class="qq-btn qq-delete-icon" aria-label="Delete"></span> 
                </button> 
                <button type="button" class="qq-btn qq-upload-pause-selector qq-upload-pause"> 
                    <span class="qq-btn qq-pause-icon" aria-label="Pause"></span> 
                </button> 
                <button type="button" class="qq-btn qq-upload-continue-selector qq-upload-continue"> 
                    <span class="qq-btn qq-continue-icon" aria-label="Continue"></span> 
                </button> 
            </div> 
        </li> 
    </ul> 
    <dialog class="qq-alert-dialog-selector"> 
        <div class="qq-dialog-message-selector"></div> 
        <div class="qq-dialog-buttons"> 
            <button type="button" class="qq-cancel-button-selector">Close</button> 
        </div> 
    </dialog> 
    <dialog class="qq-confirm-dialog-selector"> 
        <div class="qq-dialog-message-selector"></div> 
        <div class="qq-dialog-buttons"> 
            <button type="button" class="qq-cancel-button-selector">No</button> 
            <button type="button" class="qq-ok-button-selector">Yes</button> 
        </div> 
    </dialog> 
    <dialog class="qq-prompt-dialog-selector"> 
        <div class="qq-dialog-message-selector"></div> 
        <input type="text"> 
        <div class="qq-dialog-buttons"> 
            <button type="button" class="qq-cancel-button-selector">Cancel</button> 
            <button type="button" class="qq-ok-button-selector">Ok</button> 
        </div> 
    </dialog> 
</div>`;

function getImageUploadApiUrl() {
    var baseUrl = window.location.protocol + '//' + window.location.host;
    var pathname = window.location.pathname.split('/');
    var eventShortName = pathname[1];
    var lang = pathname[2];

    return baseUrl + '/' + eventShortName + '/' + lang + '/forms/file_response';
}

function initImageUploaders(index, elem) {
    var loaderCtrl = $(elem).find('.fine-uploader-ctrl');
    var productCode = loaderCtrl.parents(".forms") ? loaderCtrl.parents(".forms").data("product-code") : null;
    var formUUID = loaderCtrl.parents("form")[0] ? loaderCtrl.parents("form")[0].id : null;

    var baseApiUrl = getImageUploadApiUrl();
    var loaderElement = $(elem).find('.image-uploader, .fine-uploader')[0];
    var oldValueElement = $(elem).find('.old_value');
    var uploader = new qq.FineUploader({
        debug: false,
        template: "fineuploader-template",
        element: loaderElement,
        request: {
            endpoint: productCode ? baseApiUrl + "/" + productCode : baseApiUrl,
            params: {
                formUUID: formUUID
            }
        },
        deleteFile: {
            enabled: true,
            method: "DELETE",
            endpoint: baseApiUrl
        },
        validation: {
            allowedExtensions: imageExtensions,
            itemLimit: 1,
            sizeLimit: 41943040 // 40 MB = 50 * 1024 * 1024 bytes
        },
        messages: {
            sizeError: "{file} is too large, maximum file size is 40MB"
        },
        thumbnails: {
            placeholders: {
                notAvailablePath: '/static/default/img/document_icon.png'
            }
        },
        uuidName: "uuid",
        callbacks: {
            onComplete: function (id, name, response) {
                if (response.success) {
                    var serverPathToFile = response.filePath,
                        $fileItem = $(this.getItemByFileId(id));

                    $fileItem.find(".qq-upload-file").attr("href", serverPathToFile)

                    loaderCtrl.val(response.file_value);
                    loaderCtrl.trigger("change");
                    notificationManager.success("File successfully uploaded");
                }
            },
            onSubmitDelete: function (id) {
                if (loaderCtrl.attr("required") === "required") {
                    loaderCtrl.val("");
                    loaderCtrl.trigger("change");
                    this.cancel(id);
                    notificationManager.success("Please note: that old file will be saved if you don't choose another file");
                }
            },
            onDeleteComplete: function (id, name, response) {
                loaderCtrl.val("");
                loaderCtrl.trigger("change");
            }
        }
    });
    var uploaded = loaderCtrl.attr("uploader-hidden");

    if (uploaded !== "") {
        loaderCtrl.val(uploaded);
        loaderCtrl.trigger("change");
        oldValueElement.val(uploaded);
        var fileIndex = 0;
        var file = {name: uploaded.split("/").reverse()[0], uuid: uploaded.split("/").reverse()[1]};
        if (imageExtensions.indexOf(uploaded.split(".").reverse()[0]) > -1) {
            file.thumbnailUrl = uploaded;
        }
        uploader.addInitialFiles([file]);

        loaderCtrl.parent().find('.qq-upload-file').attr("href", uploaded);
    }
    if (loaderCtrl.data("disabled")) {
        $(elem).find(".qq-upload-delete, .qq-upload-button").hide();
    }

}

$(document).ready(function () {
    if ($('#fineuploader-template').length === 0){
        $('<script>' + templateStr + '</script>')
            .attr('type', 'text/template')
            .attr('id', 'fineuploader-template')
            .appendTo('body');
    }
    $(".image-upload").each(function (index, elem) {
        initImageUploaders(index, elem);
    });
});
;
$(document).ready(function(){
    
    function refreshLayouts(){
        setTimeout(function(){
            $('.isotope-judge-grid').each(function(index) {
                 $(this).isotope('layout');
            });
        }, 100);
    }
    /*
    function matchAllHeights() {
        
        $('.isotope-judge-grid.view-tiles .judge.masonry .c-name').matchHeight();
        $('.isotope-judge-grid.view-tiles .judge.masonry .c-jobtitle').matchHeight();
        $('.isotope-judge-grid.view-tiles .judge.masonry .c-company').matchHeight();
        $('.isotope-judge-grid.view-tiles .judge.masonry').matchHeight();
        refreshLayouts();
    }
    */
    
    $('.ev-judge-list .judge.list').each(function(index) {
        var $jListItem = $(this);
    
        $jListItem.on('click', '.showhide-row', function () {
            console.log("judge list show/hide");
            var gridItem = $(this);
            var thisShowHide = gridItem.siblings('.speaker-showhide');
            if (thisShowHide.is( ":hidden" )) {
                //thisShowHide.show();
                thisShowHide.slideDown(300, function() {
                    gridItem.parents('.judge').addClass('selected');
                });

            }
            else {
                thisShowHide.slideUp(300, function() {
                   gridItem.parents('.judge').removeClass('selected');
                });
            }

        });
    });
    
    $('.isotope-judge-grid').each(function(index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry

        if (gutter > 0){
            $('.isotope-judge-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }

        $iGrid.isotope ({
            layoutMode: layoutMode,
            itemSelector: '.isotope-judge-grid .grid-item',
            percentPosition: true,
            masonry: {
                columnWidth: '.isotope-judge-grid .grid-sizer'
            },
            fitColumns: {
                columnWidth: '.isotope-judge-grid .grid-sizer'
            }
        });
        $iGrid.imagesLoaded().progress( function() {
          $iGrid.isotope('layout');
        });

        if (layoutMode === 'fitRows') {
            //$iGrid.find('.grid-item').responsiveEqualHeightGrid();
        }


        $iGrid.on('click', '.showhide-row', function () {
            console.log("judge show/hide");
            var gridItem = $(this);
            var thisShowHide = gridItem.siblings('.speaker-showhide');
            if (thisShowHide.is( ":hidden" )) {
                thisShowHide.show();
                $iGrid.isotope('layout');
                gridItem.parents('.judge').addClass('selected');

            }
            else {
                thisShowHide.slideUp(300, function() {
                   $iGrid.isotope('layout');
                   gridItem.parents('.judge').removeClass('selected');
                });
            }

        });

    });
    
    // List filtration
    function hideItem(item, gotGrid){
        if (gotGrid){
            item.parent().hide();
        }
        else {
            item.hide();
        }
        
    }
    function showItem(item, gotGrid){
        if (gotGrid){
            item.parent().show();
        }
        else {
            item.show();
        }
    }
    
    function filterSpeakerItems(tab, filter){
        var gotGrid = tab.find('.isotope-judge-grid').length;
        
        tab.find('.judge').each(function(idx, item){
            var row = $(item);
            showItem(row, gotGrid);

            var rowData = row.find('.filter-data');
            
            if (rowData){
                var hide = false;
                if (filter.firstName){
                    var fName = rowData.find('.first-name-filter-data').text().toLowerCase();
                    if (fName.indexOf(filter.firstName.toLowerCase()) < 0){
                        hide = true;
                    }
                }
                if (filter.lastName){
                    var lName = rowData.find('.last-name-filter-data').text().toLowerCase();
                    if (lName.indexOf(filter.lastName.toLowerCase()) < 0){
                        hide = true;
                    }
                }
                if (filter.company){
                    var lName = rowData.find('.company-filter-data').text().toLowerCase();
                    if (lName.indexOf(filter.company.toLowerCase()) < 0){
                        hide = true;
                    }
                }

                if (filter.link && filter.link.toLowerCase() !== 'all'){
                    var name = rowData.find('.first-name-filter-data').text().toLowerCase();
                    if (!name.startsWith(filter.link.toLowerCase())){
                        hide = true;
                    }
                }
                if (hide){
                    hideItem(row, gotGrid);
                }
            }
        });

        tab.find('.records-counter').text(tab.find('.speaker:visible').length);
    }

    $(".filter-button-judges").click(function(event) {
        var tab = $(this).closest('.ev-judge-list');

        event.preventDefault();

        var filter = {};
        var clear = $(this).hasClass('clear-filter');

        var searchTbxLast = tab.find('input.search-last-name');
        if (searchTbxLast.length){
            if(clear){
                searchTbxLast.val('');
            }
            filter.lastName = searchTbxLast.val();
        }
        var searchTbxFirst = tab.find('input.search-first-name');
        if (searchTbxFirst.length){
            if(clear){
                searchTbxFirst.val('');
            }
            filter.firstName = searchTbxFirst.val();
        }

        filterSpeakerItems(tab, filter);
        refreshLayouts();
        tab.find('a.filter-az-link-judges').removeClass('active');
    });

    $('a.filter-az-link-judges').click(function(event){
        var link = $(this);
        var tab = link.closest('.ev-judge-list');

        // if tabs found - prevent submission and filter client-side, otherwise use server-side filtration
        if (tab.length){
            event.preventDefault();
        }

        tab.find('a.filter-az-link-judges').removeClass('active');
        link.addClass('active');

        filterSpeakerItems(tab, {link: link.text()});
        refreshLayouts();
    });

});;
$(document).ready(function() {
    
    var stat = $('.ev-statistics'),
        statItemsValues = [],
        margin = $('.ev-statistics-item').innerHeight(),
        clientHeight = document.documentElement.clientHeight;
        
        
    setTimeout(function() {getScroll();});
        
    for (var i = 0, l = stat.find('.ev-statistics-item').length; i < l; i++) {
        var elem = $(stat.find('.ev-statistics-item')[i]),
            value = elem.find('.stats-value').html();
            
        statItemsValues.push(value);
        
        if (i == l - 1) {
            $('.stats-value').html('0');
        }
    }
    
    $(window).scroll(function() {
        getScroll();
    });
    
    $(window).resize(function() {
        clientHeight = document.documentElement.clientHeight;
    });
    
    function getScroll() {
        if (document.querySelector('.ev-statistics')) {
            if (window.pageYOffset > stat.offset().top - clientHeight + margin) {
                scrollListen();
            }
        }
    }
    
    function scrollListen() {
        for (var i = 0, l = stat.find('.ev-statistics-item').length; i < l; i++) {
            var elem = $(stat.find('.ev-statistics-item')[i]),
                value = statItemsValues[i];
            statCount(elem, value, 0, 0);
        }
        scrollListen = function() {};
    }
    
    function statCount(el, val, it, delay) {
        setTimeout(function() {
            var value = parseInt(el.find('.stats-value').html()),
                bit = val.length,
                min = 1,
                max = 9;
            
            if (bit > 1) {
                for (var i = 0; i < bit - 1; i++) {
                    min += '0';
                    max += '0';
                }
                min = parseInt(min);
                max = parseInt(max);
            }
            
            var number = Math.floor(Math.random() * (max - min) + min);
            
            if (it != 9)
                el.find('.stats-value').html(number);
            else
                el.find('.stats-value').html(val);
            
            if (it < 9) {
                statCount(el, val, ++it, 50);
            }
        }, delay);
    }
});;
$(document).ready(function() {
    // RSS feed parser
    $('.ev-rss-feed').each(function(index) {
        var feedElem = $(this);
        var feedUrl = feedElem.data('rss-url');
        var feedUUID = feedElem.data('item-uuid');
        var displayMax = feedElem.data('display-max') || 0;
        
        get_feed(feedUrl, feedElem, feedUUID, displayMax);

    });
});
// save to cache
function saveToSessioStore(key, txt) {
  window.sessionStorage.setItem(key, txt);
}
// read from cache
function readFromSessioStore(key) {
   return window.sessionStorage.getItem(key);
}

function buildFeedHTML(txt, feedElem, displayMax){
    var feedObj = $.parseJSON(txt);
    var dateFormats = [moment.ISO_8601, 'dd MMM DD YYYY HH:mm:ss zz', 'ddd, DD MMM YYYY HH:mm:ss zz', 'YYYY-MM-DDTHH:mm:ss.SSSZ', 'MMMM D, YYYY HH:mm A'];
    
    var feed = $('<div class="feed-container">');
    $.each(feedObj.entries, function(idx, entry) {
        var entryImages = '';
        if (entry.enclosures && entry.enclosures.length){
            $.each(entry.enclosures, function(idxe, closure) {
                if (closure.type && closure.type.match(/^image/)){
                    entryImages += '<img class="feed-image" src="'+ closure.href+'" data-lightbox="image-'+idx+'-'+ idxe +'" data-title="'+ entry.title +'" />'
                }
            });
        }
        else if (entry.media_content && entry.media_content.length){
            $.each(entry.media_content, function(idxm, media) {
                if (media.type && media.type.match(/^image/)){
                    entryImages += '<img class="feed-image" src="'+ media.url+'" data-lightbox="image-'+idx+'-'+ idxm +'" data-title="'+ (media.title || entry.title) +'" />'
                }
            });
        }
        
        var entryNode = $('<div class="feed-entry">')
        entryNode.append($('<a class="feed-headline" target="_blank">').attr('href',entry.link).text(entry.title));
        entryNode.append($('<div class="feed-date">').text(moment(entry.published, dateFormats).format('lll')));
        
        var contentNode = $('<div class="feed-content">');
        if (entryImages !== '') { contentNode.append($('<div class="feed-images">').html(entryImages)); }
        contentNode.append($('<div class="feed-summary">').html(entry.summary));
        contentNode.append($('<div style="clear:both">'));
        entryNode.append(contentNode);
        
        feed.append(entryNode);
        
    });
    feedElem.append(feed);
}

function get_feed(url, feedElem, feedUUID, displayMax, csrftoken){
    var sessionFeed = readFromSessioStore(feedUUID);
    if (sessionFeed){
        buildFeedHTML(sessionFeed, feedElem, displayMax);
    }
    else {
        var proxy = location.pathname.split('/')[1] === 'admin' ? "/admin/rss" : "../async/rss";
        $.post(proxy, {"rss_url": url, "get_max": displayMax}, function(data) {
            saveToSessioStore(feedUUID, data);
            buildFeedHTML(data, feedElem, displayMax);
        });
    }
};
var rssFeeds = [];
$(document).ready(function() {
    
    // RSS feed parser (lists)
    $('.ev-rss-feed-list').each(function() {
        var self = $(this);
        var feedContainer = self.find('.feed-container');
        var viewMode = self.data('viewMode');
        var shuffleArticles = self.data('shuffle');

        
        var rssFeedCols = self.data('feed-list-cols');
        
        self.children('.ev-rss-feed-source').each(function(index) {
            var feedElem = $(this);
            var rssFeed = {};
            rssFeed.feedUrl = feedElem.data('rss-url');
            rssFeed.feedUUID = feedElem.data('item-uuid');
            rssFeed.displayMax = feedElem.data('display-max') || 0;
            rssFeed.feedContext = feedElem.data('feed-context');
            
            rssFeeds.push(rssFeed);
        });
        
        get_feed_list(rssFeeds, rssFeedCols, feedContainer, viewMode, shuffleArticles);
    });
});

function buildFeedSliderHTML(rssFeeds, rssFeedCols, feedContainer, shuffleArticles) {
    
    var dateFormats = [moment.ISO_8601, 'dd MMM DD YYYY HH:mm:ss zz', 'ddd, DD MMM YYYY HH:mm:ss zz', 'YYYY-MM-DDTHH:mm:ss.SSSZ', 'MMMM D, YYYY HH:mm A'];
    var count = 1;
    var items = [];
    $.each(rssFeeds, function(idx, feedItem) {
        var feedUrl, feedUUID, displayMax, feedContext, sessionFeed, feedObj;
        feedUrl = feedItem.feedUrl;
        feedUUID = feedItem.feedUUID;
        displayMax = feedItem.displayMax;
        feedContext = feedItem.feedContext;
        sessionFeed = readFromSessioStore(feedUUID);
        
        if (sessionFeed) {
            feedObj = $.parseJSON(sessionFeed);
            
            if (feedObj.entries.length) {
                
                $.each(feedObj.entries, function(idx, entry) {
                    
                    var countPos = (count % 2 === 0) ? 'even' : 'odd';
                    var countFives = (count % 5 === 0) ? 'fives' : '';
                    var countClass = countPos + ' ' + countFives;
                    
                    var entryImages = [];
                    if (entry.enclosures && entry.enclosures.length){
                        $.each(entry.enclosures, function(idxe, closure) {
                            if (closure.type && closure.type.match(/^image/)){
                                //entryImages.push('<img class="feed-entry-image" src="'+ closure.href+'" />');
                                entryImages.push(closure.href);
                            }
                        });
                    }
                    else if (entry.media_content && entry.media_content.length){
                        $.each(entry.media_content, function(idxm, media) {
                            if (media.type && media.type.match(/^image/)){
                                //entryImages.push('<img class="feed-entry-image" src="'+ media.url+'" />');
                                entryImages.push(media.url);
                            }
                        });
                    }
                    var entrySummary = $('<div class="feed-entry-summary">');
                    var entryInlineImages = $('<div class="feed-entry-inline-images">');
                    entrySummary.append(entry.summary);
                    entrySummary.find('img').each(function() {
                        entryImages.push($(this).attr('src'));
                    });
                    
                    var entryNode = $('<div>');
                    var img = entryImages.length ? 'style="background-image: url('+entryImages[0]+')"' : '';
                    var gotImg = entryImages.length ? ' image' : ' noimage';
                    var contentNode = $('<div class="feed-entry-content'+ gotImg+'" '+img+'>');

                    var entryHeadline = $('<span class="feed-entry-headline ct-title">');
                    entryHeadline.append($('<a class="feed-entry-link" target="_blank">').attr('href', entry.link).html(entry.title + ' <sup><i class="fa fa-external-link"></i></sup>'));
                    contentNode.append(entryHeadline);
                    entryNode.append(contentNode);

                    items.push(entryNode);
                    count++;
                });
                
            }
        }
    });
    feedContainer.append(shuffleArticles ? shuffleArray(items) : items);
    
    var sliderElem = feedContainer;
    var sliderHeight = sliderElem.data('slider-height');
    var imageContainer;
    var autoheight = sliderElem.data('slider-autoheight') || false;
    var showSlides = sliderElem.data('slides-to-show') || 1;
    var slideCount = sliderElem.children().length;
    var showNav = (sliderElem.data('show-nav') && slideCount > 1) || false;
    var showDots = showNav;
    var variableWidth = sliderElem.data('variable-width') || false;
    var setSpeed = parseInt(sliderElem.data('slider-speed'));
    var autoPlay = (typeof sliderElem.data('autoplay') !== 'undefined') ? sliderElem.data('autoplay') : true;
    if ( slideCount <= 1 ){ autoPlay = false; }
    var autoplaySpeed = setSpeed ? setSpeed*1000 : 8000;
    var centerMode = sliderElem.data('center-mode') || false;
        
    
    var responsiveSettings = {
        0:{
            items: 1,
        },
        480:{
            items: (showSlides > 3) ? 3 : showSlides,
        },
        768:{
            items: showSlides,
        }
    };
    // owl start
    var owlOptions = {
        items: showSlides,
        center: centerMode,
        autoHeight: autoheight,
        autoplay: autoPlay,
        autoplayTimeout: autoplaySpeed,
        loop: slideCount > 1,
        stagePadding: 0,
        dots: showDots,
        nav: showNav,
        navText: [
          "<i class='fa fa-chevron-left fa-3'></i>",
          "<i class='fa fa-chevron-right fa-3'></i>"
          ],
        responsive: responsiveSettings
    };

    var owl = feedContainer.owlCarousel(owlOptions);
    
    if(sliderHeight) {
        var sizeUnits = sliderHeight.match(/(\d+)(%|px)/);
        if (sizeUnits) {
            sliderElem.data('setHeight', parseInt(sizeUnits[1]));
            sliderElem.data('units', sizeUnits[2]);
            owlResize(sliderElem);
            
            $(window).resize(function() {
                owlResize(sliderElem);

            });
        }
    }


}


function buildFeedListHTML(rssFeeds, rssFeedCols, feedContainer, shuffleArticles) {
    
    var dateFormats = [moment.ISO_8601, 'dd MMM DD YYYY HH:mm:ss zz', 'ddd, DD MMM YYYY HH:mm:ss zz', 'YYYY-MM-DDTHH:mm:ss.SSSZ', 'MMMM D, YYYY HH:mm A'];
    var count = 1;
    var items = [];
    $.each(rssFeeds, function(idx, feedItem) {
        var feedUrl, feedUUID, displayMax, feedContext, sessionFeed, feedObj;
        feedUrl = feedItem.feedUrl;
        feedUUID = feedItem.feedUUID;
        displayMax = feedItem.displayMax;
        feedContext = feedItem.feedContext;
        sessionFeed = readFromSessioStore(feedUUID);
        //console.log("feedUUID: " + feedUUID);
        //console.log("sessionFeed: " + sessionFeed);
        
        if (sessionFeed) {
            feedObj = $.parseJSON(sessionFeed);
            
            if (feedObj.entries.length) {
                $.each(feedObj.entries, function(idx, entry) {
                    
                    var countPos = (count % 2 === 0) ? 'even' : 'odd';
                    var countFives = (count % 5 === 0) ? 'fives' : '';
                    var countClass = countPos + ' ' + countFives;
                    
                    var feed = $('<div class="grid-item grid-cols-' + rssFeedCols + '">');
                    var entryImages = '';
                    if (entry.enclosures && entry.enclosures.length){
                        $.each(entry.enclosures, function(idxe, closure) {
                            if (closure.type && closure.type.match(/^image/)){
                                entryImages += '<img class="feed-entry-image" src="'+ closure.href+'" data-lightbox="image-'+idx+'-'+ idxe +'" data-title="'+ entry.title +'" />';
                            }
                        });
                    }
                    else if (entry.media_content && entry.media_content.length){
                        $.each(entry.media_content, function(idxm, media) {
                            if (media.type && media.type.match(/^image/)){
                                entryImages += '<img class="feed-entry-image" src="'+ media.url+'" data-lightbox="image-'+idx+'-'+ idxm +'" data-title="'+ (media.title || entry.title) +'" />';
                            }
                        });
                    }
                    
                    var entryNode = $('<div class="feed-entry ' + countClass + '">');
                    var contentNode = $('<div class="feed-entry-content">');
                    if (entryImages !== '') { contentNode.append($('<div class="feed-entry-images">').html(entryImages)); }
                    var entrySummary = $('<div class="feed-entry-summary">');
                    var entryInlineImages = $('<div class="feed-entry-inline-images">');
                    entrySummary.append(entry.summary);
                    entrySummary.find('img').each(function() {
                        var i = $(this).detach();
                        entryInlineImages.append(i);
                    });
                    contentNode.append(entryInlineImages);
                    var entryHeadline = $('<div class="feed-entry-headline ct-title">');
                    entryHeadline.append($('<a class="feed-entry-link" target="_blank">').attr('href', entry.link).html(entry.title + ' <sup><i class="fa fa-external-link"></i></sup>'));
                    contentNode.append(entryHeadline);
                    contentNode.append(entrySummary);
                    contentNode.append($('<div style="clear:both">'));
                    entryNode.append(contentNode);
                    feed.append(entryNode);
                    items.push(feed)
                    
                    count++;
                });
            }
        }
    });
    feedContainer.append(shuffleArticles ? shuffleArray(items) : items);
    isotopeLayouts();
}
var completeFeeds = 0;
function checkComplete(rssFeeds, rssFeedCols, feedContainer, viewMode, shuffleArticles){
    completeFeeds++;
    if( completeFeeds === rssFeeds.length){
        if (viewMode === 'slider'){
            buildFeedSliderHTML(rssFeeds, rssFeedCols, feedContainer, shuffleArticles);
        }
        else {
            buildFeedListHTML(rssFeeds, rssFeedCols, feedContainer, shuffleArticles);
        }
    }
}

function get_feed_list(rssFeeds, rssFeedCols, feedContainer, viewMode, shuffleArticles) {
    $.each(rssFeeds, function(idx, feedItem) {
        var feedUrl, feedUUID, displayMax, feedContext, sessionFeed;
        feedUrl = feedItem.feedUrl;
        feedUUID = feedItem.feedUUID;
        displayMax = feedItem.displayMax;
        feedContext = feedItem.feedContext;
        sessionFeed = readFromSessioStore(feedUUID);
        if (!sessionFeed){
            var proxy = location.pathname.split('/')[1] === 'admin' ? "/admin/rss" : "../async/rss";
            $.post(proxy, {"rss_url": feedUrl, "get_max": displayMax}, function(data) {
                saveToSessioStore(feedUUID, data);
                checkComplete(rssFeeds, rssFeedCols, feedContainer, viewMode, shuffleArticles);
            });
        }
        else{
            checkComplete(rssFeeds, rssFeedCols, feedContainer, viewMode, shuffleArticles);
        }
    });
}

function shuffleArray(array) {
  var currentIndex = array.length, temporaryValue, randomIndex;

  // While there remain elements to shuffle...
  while (0 !== currentIndex) {

    // Pick a remaining element...
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;

    // And swap it with the current element.
    temporaryValue = array[currentIndex];
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temporaryValue;
  }

  return array;
}

function isotopeLayouts() {
    $('.isotope-feed-grid').each(function(index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry

        if (gutter > 0){
            $('.isotope-feed-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }

        $iGrid.isotope ({
            layoutMode: layoutMode,
            itemSelector: '.isotope-feed-grid .grid-item',
            percentPosition: true,
            transitionDuration: 0,
            masonry: {
                columnWidth: '.isotope-feed-grid .grid-sizer'
            },
            fitColumns: {
                columnWidth: '.isotope-feed-grid .grid-sizer'
            },
            fitRows: {
              columnWidth: '.isotope-feed-grid .grid-sizer'
            }
        });
        $iGrid.imagesLoaded().progress( function() {
          $iGrid.isotope('layout');
        });

    });
}

;
$(document).ready(function() {
    var url = window.location.pathname.substr(window.location.pathname.indexOf('//') + 1);
    var hash = window.location.hash;
    var parts = url.split('/');
    var relLink = '../' + parts[parts.length - 2] + '/' + parts[parts.length - 1] + hash;
    
    var elems = $('a.ev-menu-link[href="' + relLink + '"]');
    elems.each(function(){
        $(this).parent('li').addClass('location').parent('ul').parent('li').addClass('location').parent('ul').parent('li').addClass('location');
    });
    
    $('.menus-list > li').each(function(ind, el) {
        var items = $(el).find('ul');
        if ( items.length > 0 ) {
            $(el).children('a').click(function(event) {
                if ($(this).attr('href') === '#') {
                    event.preventDefault();
                }
            });
        }
    });
    $('.menus-list > li > ul > li').each(function(ind, el) {
        var items = $(el).find('ul');
        if ( items.length > 0 ) {
            $(el).children('a').click(function(event) {
                event.preventDefault();
            });
        }
    });
    $('.navbar-nav > li').each(function(ind, el) {
        var items = $(el).find('ul');
        if ( items.length > 0 ) {
            $(el).children('a').click(function(event) {
                event.preventDefault();
            });
        }
    });
    $('.navbar-nav > li > ul > li').each(function(ind, el) {
        var items = $(el).find('ul');
        if ( items.length > 0 ) {
            $(el).children('a').click(function(event) {
                event.preventDefault();
            });
        }
    });

    $('[data-toggle="offcanvas"]').click(function () {
        var target = $(this).attr('data-target');
        var type = $(this).attr('data-toggle-type');
        if ($(target).hasClass('active')) $(target).find('.active').removeClass('active');
        $(target).toggleClass('active');
        $('#header, #main-content, #footer').toggleClass('offcanvas-active-' + type).removeClass('offcanvas-level-2-active-' + type).removeClass('offcanvas-level-3-active-' + type);
    });
    $('[data-toggle="offcanvas-dropdown"]').click(function () {
        var target = $(this).attr('data-target');
        var level =  $(target).attr('data-menu-level');
        console.log("level: " + level);
        var type = $(this).attr('data-toggle-type');
        $(target).find('.active').removeClass('active');
        $(this).parent().siblings('.offcanvas-dropdown').children('.offcanvas-dropdown-menu').removeClass('active');
        $(target).not('.active').addClass('active');
        if (level == '3') {
            $('#header, #main-content, #footer').not('.offcanvas-level-3-active-' + type).addClass('offcanvas-level-3-active-' + type);
        } else {
            $('#header, #main-content, #footer').removeClass('offcanvas-level-3-active-' + type);
            $('#header, #main-content, #footer').not('offcanvas-level-2-active-' + type).addClass('offcanvas-level-2-active-' + type);
        }
    });
    $('.oc-close-icon').click(function () {
        var level =  $(this).parent().attr('data-menu-level');
        $(this).parent().find('ul').removeClass('active');
        $(this).parent().removeClass('active');
        if (level == '1') {
            $('#header, #main-content, #footer').removeClass("offcanvas-active-off-canvas-left offcanvas-active-off-canvas-right offcanvas-level-2-active-off-canvas-left offcanvas-level-2-active-off-canvas-right offcanvas-level-3-active-off-canvas-left offcanvas-level-3-active-off-canvas-right");
            $(this).siblings('.navbar-nav').children('.offcanvas-dropdown').children('.offcanvas-dropdown-menu').removeClass('active').children('.offcanvas-dropdown').children('.offcanvas-dropdown-menu').removeClass('active');
        } else if (level == '2') {
            $('#header, #main-content, #footer').removeClass("offcanvas-level-2-active-off-canvas-left offcanvas-level-2-active-off-canvas-right offcanvas-level-3-active-off-canvas-left offcanvas-level-3-active-off-canvas-right");
            $(this).siblings('.navbar-nav').children('.offcanvas-dropdown').children('.offcanvas-dropdown-menu').removeClass('active');
        } else if (level == '3') {
            $('#header, #main-content, #footer').removeClass("offcanvas-level-3-active-off-canvas-left offcanvas-level-3-active-off-canvas-right");
        }
    });
    
    offCanvasMenuFix();
});
function offCanvasMenuFix() {
    var ocMenu = $('.ev-menu.off-canvas').length;
    if (ocMenu && ocMenu.length){
        var menu = ocMenu.first();
        var menuparent = menu.parent().parent();
        if ($( window ).scrollTop() > menu.height()) {
            menuparent.addClass("off-canvas-fixed-menu");
        } else {
            menuparent.removeClass("off-canvas-fixed-menu");
        }
    }
}

$( window ).scroll(function () {
    offCanvasMenuFix();
});
;
// TODO: add polyfill for IE

const ARTICLE_TYPES = {
    NEWS: 'news',
    BLOG: 'blog',
    VIDEO: 'video'
};

const ARTICLE_MODES = {
    EXTERNAL: 'external',
    LOCAL: 'article'
};

function clickTagOrCat(taxonomyType, val){
    $(document).trigger("articleTaxonomyClick"+taxonomyType, [ taxonomyType, val ] );
}
/**
 * Helper for URL params manipulations
 * @returns {NewsFeedUrlManager}
 * @constructor
 */
function NewsFeedUrlManager(feedId) {
    var self = this;
    self.id = feedId;

    self.FILTER_PREFIX = 'n';
    self.FILTER_FEED_ID_DELIMITER = '~';
    self.FILTERS = {
        CATEGORIES: 'cats',
        TAGS: 'tags',
        SEARCH: 'name',
        VIEW: 'view',
        PAGE: 'page'
    };

    /**
    * Build URL key for filter
    * @param {string} filter: filter name
    * @returns {string}
    * @private
    */
    self._getFilterKey = function(filter) {
        return self.FILTER_PREFIX + filter + self.FILTER_FEED_ID_DELIMITER + self.id;
    };

    /**
    * Set filter value to URL
    * @param {string} key: filter name
    * @param {string} value: value
    * @param {boolean} keepEmpty: keep empty string in URL
    */
    self.setFilter = function (key, value, keepEmpty) {
        var query = new URLSearchParams(window.location.search);
        var filterName = self._getFilterKey(key);

        if (value || keepEmpty) {
            query.set(filterName, value);
        }
        else {
            query.delete(filterName);
        }

        window.history.replaceState({}, '', location.pathname + '?' + query);
    };

    /**
    * Get filter value from URL
    * @param {string} key: filter name
    * @returns {string|null}
    */
    self.getFilter = function (key) {
        var query = new URLSearchParams(window.location.search);
        var filterName = self._getFilterKey(key);

        if (query.has(filterName)) {
            return query.get(filterName);
        }
        return null;
    };

    /**
    * Get filter key for taxonomy
    * @param {string} taxonomy: taxonomy name
    * @returns {string}
    */
    self.getTaxonomyFilterKey = function (taxonomy) {
        return {
            'category': self.FILTERS.CATEGORIES,
            'tag': self.FILTERS.TAGS,
        }[taxonomy];
    };

    /**
    * Get whole query with filters and pagination
    * @param {number} pageNumber: page to load
    * @returns {string}
    */
    self.getFiltersQuery = function (pageNumber) {
        var query = new URLSearchParams(window.location.search);
        if (pageNumber) {
            query.set(self._getFilterKey(self.FILTERS.PAGE), pageNumber);
        }
        return query.toString();
    };

    return self;
}

/**
 * Wrapper for feed controls
 * @returns {NewsFeedControls}
 * @constructor
 */
function NewsFeedControls(feed) {
    var self = this;

    self.urlManager = feed.urlManager;
    self.rootElement = feed.rootElement;
    self.feed = feed;

    self.PAGE_SPINNER_DELAY = 600;
    self.SEARCH_DEBOUNCE_DELAY = 500;
    self.INFINITE_SCROLL_OFFSET_PX = 500;

    /** View type changer */
    self.initViewTypeChanger = function (onTypeChange) {
        var viewTypeButtons = self.rootElement.find('.view-change-button');

        function setViewTypeActive(viewType) {
            var button = viewTypeButtons.filter('[data-view-type="' + viewType + '"]');
            if (button) {
                viewTypeButtons.addClass('btn-default').removeClass('btn-primary');
                button.addClass('btn-primary');
                onTypeChange(viewType);
            }
        }

        var initialValue = self.urlManager.getFilter(self.urlManager.FILTERS.VIEW);
        if (initialValue) {
            setViewTypeActive(initialValue, true);
        }

        viewTypeButtons.each(function (index, el) {
            $(el).on('click', function () {
                setViewTypeActive($(el).data('view-type'));
            });
        });
    };

    /** Search by article title */
    self.initSearch = function (onSearchInput) {
        var searchInput = self.rootElement.find(".feed-search-input");
        var searchClearBtn = self.rootElement.find("[data-search-clear]");

        var initialValue = self.urlManager.getFilter(self.urlManager.FILTERS.SEARCH);
        if (initialValue) {
            searchInput.val(initialValue);
        }

        searchInput.on("keyup", _.debounce(function() {
            onSearchInput(searchInput.val());
        }, self.SEARCH_DEBOUNCE_DELAY));

        searchClearBtn.on("click", function() {
            searchInput.val("");
            onSearchInput(searchInput.val());
        });
    };

    /** Tags and categories */
    self.initTaxonomies = function (onChange) {
        self.rootElement.find("[data-taxonomy]").each(function(index, el) {
            var taxonomyElement = $(el);
            var taxonomyType = taxonomyElement.data("taxonomy");

            var taxonomyItems = taxonomyElement.find("[data-" + taxonomyType + "-id]");
            var taxonomyItemActiveClass = taxonomyType === "category" ? "label-success" : "label-primary";

            var initialValue = self.urlManager.getFilter(self.urlManager.getTaxonomyFilterKey(taxonomyType));
            if (typeof initialValue === "string") {
                var items = initialValue.split("|");
                taxonomyItems.removeClass(taxonomyItemActiveClass).addClass("label-default");
                taxonomyItems.filter(function () {
                    return items.indexOf($(this).data(taxonomyType + "-id").toString()) > -1;
                }).addClass(taxonomyItemActiveClass);
            }

            /** Setup icon transformation */
            taxonomyElement.on("show.bs.collapse hide.bs.collapse", function () {
                $(this).find(".fa.collapse-icon").toggleClass("fa-chevron-down fa-chevron-up");
            });

            /** Clear taxonomy selection */
            taxonomyElement.find("button.reset-taxonomy").on("click", function() {
                taxonomyItems.removeClass(taxonomyItemActiveClass).addClass("label-default");
                // Reset to default filters
                taxonomyItems.filter(function () {
                    return defaultItems[taxonomyType].indexOf($(this).data(taxonomyType + "-id").toString()) > -1;
                }).addClass(taxonomyItemActiveClass);
                onChange(taxonomyType, taxonomyItems.filter('.' + taxonomyItemActiveClass).map(function () {
                    return $(this).data(taxonomyType + '-id');
                }).get().join("|"));
            });

            /** click event handler on article tags - custom event */
            $(document).on("articleTaxonomyClick"+taxonomyType , function( event, ttype, valClicked ) {
                self.taxonomyFilter(onChange, ttype, taxonomyItems, valClicked)
            });

            /** Toggle selection in top filters on item on click */
            taxonomyItems.on('click', function () {
                self.taxonomyFilter(onChange, taxonomyType, taxonomyItems, $(this).data(taxonomyType + '-id'))
            });

            taxonomyItems.css("cursor", "pointer");
        });
    };

    /** click handler for taxonomies */
    self.taxonomyFilter = function(onChange, taxonomyType, taxonomyItems, value){

        var filterLabel = $("[data-" + taxonomyType + "-id='"+value+"']");
        var taxonomyItemActiveClass = taxonomyType === "category" ? "label-success" : "label-primary";
        var isActive = filterLabel.hasClass(taxonomyItemActiveClass);

        filterLabel.removeClass(taxonomyItemActiveClass + ' label-default').addClass(isActive ? 'label-default' : taxonomyItemActiveClass);

        onChange(taxonomyType, taxonomyItems.filter('.' + taxonomyItemActiveClass).map(function () {
            return $(this).data(taxonomyType + '-id');
        }).get().join("|"));
    }

    self.initPagination = function (onPageChange) {
        var isPagination = self.rootElement.data('page-view') === 'Pagination';

        if (isPagination) {
            self.rootElement.find('.pagination').find("[data-page-number]").each(function(index, el) {
                $(el).on("click", function(e) {
                    e.preventDefault();
                    setTimeout(function() {
                        $(el).html("<span class='fa fa-spinner fa-pulse fa-fw'></span>");
                    }, self.PAGE_SPINNER_DELAY);
                    onPageChange(Number($(this).data("page-number")));
                });
            });
        }
        else {
            var loadMoreButton = self.rootElement.find('[data-load-more]');

            var onLoadMoreCallback = function() {
                var loadMoreButton = self.rootElement.find('[data-load-more]');
                var nextPageNumber = Number(loadMoreButton.data('page-number')) + 1;

                if (self.loadMoreListener) {
                    self.loadMoreListener.off();
                }
                loadMoreButton.html("<span class='fa fa-spinner fa-pulse fa-fw'></span>");
                onPageChange(nextPageNumber);
            };

            var totalLoadedArticles = self.rootElement.find('.feed-article').length;
            if (totalLoadedArticles < self.feed.totalCount) {
                loadMoreButton.on('click', onLoadMoreCallback);
                self.loadMoreListener = self._createLoadMoreListener(onLoadMoreCallback);
            }
            else {
                self.loadMoreListener.off();
                loadMoreButton.hide();
            }
        }
    };

    self._createLoadMoreListener = function(onLoadMore) {
        return $(document).on("scroll", function() {
            if (self.feed.isLoading) {
                return;
            }

            var contentSection = $(".article-content");

            var topOffset = $(document).scrollTop() + $(window).height();
            var contentBottom = contentSection.offset().top + contentSection.height();

            if (topOffset >= contentBottom - self.INFINITE_SCROLL_OFFSET_PX) {
                self.feed.isLoading = true;
                onLoadMore();
            }
        });
    }

    return self;
}

/**
 * News Feed general controller
 * @param rootElement
 * @returns {NewsFeed}
 * @constructor
 */
function NewsFeed(rootElement) {
    var self = this;
    self.owlOptions = {
        items: 3,
        center: false,
        autoHeight: false,
        autoplay: true,
        autoplayTimeout: 8000,
        loop: true,
        stagePadding: 0,
        dots: true,
        nav: true,
        navText: false,
        autoplayHoverPause:true,
        responsive: {
            0:{
                items: 1,
            },
            480:{
                items: 2,
            },
            768:{
                items: 3,
            },
            1100:{
                items: 4,
            }
        }
    };

    self._getArticleLink = function(article) {
        if (article.external_mode && article.EXTERNAL_LINK) {
            return article.EXTERNAL_LINK;
        }
        var eventUrlPart = window.location.pathname.split("/").slice(1, 3).join("/");
        return window.location.origin + "/" + eventUrlPart + "/node/" + article.ARTICLE_SLUG + "?type=NewsArticle";
    };

    self.initArticles = function() {
        var resultHTML = '';
        var rowIndex = 0;
        self.articles.forEach(function(article, index) {
            article.PUBLISHED_AT_LOCALE = moment(article.PUBLISHED_AT).format('L');
            if (!article.DISPLAY_AS_HERO) {
                rowIndex += 1;
            }
            article.external_mode = (article.ARTICLE_TYPE === ARTICLE_TYPES.NEWS) && (article.ARTICLE_MODE === ARTICLE_MODES.EXTERNAL);

            if (article.ARTICLE_TYPE === ARTICLE_TYPES.VIDEO) {
                article.VIDEO_HTML = evessioCreateVideoNode(article.VIDEO_URL, '100%', '100%');
            }

            resultHTML += self.templates[self.view].render({
                article: article,
                rowStart: article.DISPLAY_AS_HERO || rowIndex % 3 === 1,
                rowEnd: article.DISPLAY_AS_HERO || self.articles.length === index + 1 || rowIndex % 3 === 0,
                link: self._getArticleLink(article),
                hideDate: self.hideDate,
                categoriesFilterOn: self.categoriesFilterOn,
                tagsFilterOn: self.tagsFilterOn
            })
        });
        // clear out container
        self.articlesContainer.html('');

        // set up owl for slider
        var wrapper = self.view === 'slider' ? $('<div class="owl-carousel"></div>') : $('<div></div>');

        if (!self.articles.length) {
            var searchQuery = self.urlManager.getFilter(self.urlManager.FILTERS.SEARCH);
            var emptyMessage = searchQuery ? ("We couldn't find anything matching \"" + searchQuery + "\".") : "We couldn't find anything matching.";
            resultHTML += "<p style='text-align: center;'>" + emptyMessage + "</p>";
        }
        wrapper.append(resultHTML);
        self.articlesContainer.append(wrapper);
        if (self.view === 'slider' && self.articles.length){
            var owl = wrapper.owlCarousel(self.owlOptions);
        }
    };

    self.drawPagination = function(currentPage) {
        var totalLoadedArticles = self.rootElement.find('.feed-article').length;
        var numberOfPages = Math.ceil(self.totalCount/self.perPage);
        if (numberOfPages === 1 || totalLoadedArticles >= self.totalCount) {
            self.rootElement.find(".articles-pagination-top").html("");
            self.rootElement.find(".articles-pagination-bottom").html("");
            return;
        }

        var paginationHTML = self.paginationTemplate.render({
            CURRENT_PAGE: currentPage || self.urlManager.getFilter(self.urlManager.FILTERS.PAGE) || 1,
            TOTAL_PAGES: numberOfPages
        });

        var isPagination = self.rootElement.data('page-view') == 'Pagination';
        self.rootElement.find(".articles-pagination-bottom").html(paginationHTML);
        if (isPagination) {
            self.rootElement.find(".articles-pagination-top").html(paginationHTML);
        }
        self.controls.initPagination(self._onPageChange);
    }

    self.initTemplates = function() {
        self.templates = {};
        self.rootElement.find(".articles-template").each(function (index, el) {
            var tpl = $(el);
            self.templates[tpl.data("type")] = nunjucks.compile(tpl.html(), self.env);
        });
        self.paginationTemplate = nunjucks.compile(
            self.rootElement.find(".articles-pagination").html(),
            self.env
        );
    };

    self.initControls = function() {
        self.controls = new NewsFeedControls(self);

        self.controls.initViewTypeChanger(function (view) {
            self.view = view;
            self.urlManager.setFilter(self.urlManager.FILTERS.VIEW, view);
            self.articlesContainer.html('');
            self.initArticles();
        });

        self.controls.initSearch(function (searchQuery) {
            self.urlManager.setFilter(self.urlManager.FILTERS.SEARCH, searchQuery);
            self.urlManager.setFilter(self.urlManager.FILTERS.PAGE, null);
            self.fetchArticles(false);
        });

        self.controls.initTaxonomies(function (type, values) {
            self.urlManager.setFilter(self.urlManager.getTaxonomyFilterKey(type), values, true);
            self.urlManager.setFilter(self.urlManager.FILTERS.PAGE, null);
            self.fetchArticles(false);
        });
    };

    self._onPageChange = function(pageNumber) {
        var isPagination = self.rootElement.data('page-view') == 'Pagination';
        if (isPagination) {
            self.urlManager.setFilter(self.urlManager.FILTERS.PAGE, pageNumber, false);
        }
        self.fetchArticles(self.rootElement.data('page-view') !== 'Pagination', pageNumber);
    }

    self.fetchArticles = function(appendMode, pageNumber) {
        self.isLoading = true;

        // Abort previous request if readyState is not DONE.
        // ! This prevents articles rewrite and improves user UI
        if (!appendMode && self.loadingXHR && self.loadingXHR.readyState != 4) {
            self.loadingXHR.abort();
        }

        self.loadingXHR = $.ajax({
            url: self.articlesApiUrl + "?"  + self.urlManager.getFiltersQuery(pageNumber),
            type: 'GET',
            success: function (response) {
                if (appendMode) {
                    self.articles = self.articles.concat(response.data.items);
                }
                else {
                    self.articles = response.data.items;
                }
                self.totalCount = response.data.TOTAL_COUNT;
                self.perPage = response.data.PER_PAGE;
                self.initArticles();
                self.drawPagination(response.data.CURRENT_PAGE);
                self.isLoading = false;
                // send message
                $(document).trigger("newsArticlesRenderComplete");
            }
        });
    };

    self.rootElement = rootElement;
    self.articlesContainer = rootElement.find(".article-content");

    self.env = new nunjucks.Environment();
    self.templates = {};

    self.id = rootElement.data('feed-id');
    self.uuid = rootElement.data('feed-uuid');
    self.view = rootElement.data('initial-view');
    self.articles = newsFeedArticles ? newsFeedArticles[self.id] : [];
    self.articlesApiUrl = getApiUrl();
    self.totalCount = rootElement.data('total');
    self.perPage = rootElement.data('per-page');
    self.hideDate = rootElement.data('hide-date');
    self.isLoading = false;
    self.loadingXHR = null;
    self.categoriesFilterOn = filterState.CATEGORIES_FILTER_ON;
    self.tagsFilterOn = filterState.TAGS_FILTER_ON;


    function getApiUrl() {
        var eventUrlPart = window.location.pathname.split("/").slice(1, 3).join("/");
        return window.location.origin + "/" + eventUrlPart + "/news/feed/" + self.uuid + "/articles";
    }

    self.urlManager = new NewsFeedUrlManager(self.id);

    self.initTemplates();
    self.initArticles();
    self.initControls();
    self.drawPagination();

    return self;
}

/** Initialize news feeds on page load */
$(document).ready(function () {
    if (nunjucks){
        nunjucks.installJinjaCompat();
    }
    else {
        console.error('content type tools JS needs updating - Ctrl+F5 to refresh cache');
    }
    $(".ev-news-feed").each(function (index, element) {
        new NewsFeed($(element));
    });
});
;
$(document).ready(function() {

    $('.c2e-iframe').each(function(){

       var mapIframe = $(this);
       var c2eUrl = mapIframe.data('c2e-url');
       var utmUrl = encodeURI(c2eUrl + '&utm_medium=' + document.title);
       mapIframe.attr('src', utmUrl)
    });

    $('.ev-map').each(function(){
        var mapElement = $(this);
        var mapAddress = mapElement.data('location-address');

        var markerInfo = '<h4 class="location-address">'+ mapAddress +'</h4>';
        mapElement.gmap3({
              address: mapAddress,
              zoom: 15,
              scrollwheel: false,
              gestureHandling: 'cooperative',
              mapTypeId : google.maps.MapTypeId.ROADMAP
        })
        .marker({
            address: mapAddress
        })
        .infowindow({
            content: markerInfo
        })
        .then(function (infowindow) {
            var map = this.get(0);
            var marker = this.get(1);
            marker.addListener('click', function() {
              infowindow.open(map, marker);
            });
            infowindow.open(map, marker);
        });

    });

});
;
/**
 * Function for managing credits replicator fields
 * 'credits' are used to give credit to contibutors to an awards nomination
 * and are generally made up of First Name, Last Name, Role (job ttle), Company.
 * There could be many per entry so this function will allow multiple instances to be created and
 * stored as JSON in one field
 * 
 *  config = {
        rootIndex: ''
    }
    
    Within the HTML description of the field (i.e. where used as an awards question), the config for the structure can be passed in:
    
    <div class="credits-config" style="display: none">
        [{ "field": "firstName", "title": "First Name", "required": true },{ "field": "lastName", "title": "Last Name", "required": true },{ "field": "role", "title": "Role", "values": ["CEO", "CTO", "COO", "Director", "Head of Something"], "required": true },{ "field": "company", "title": "Company", "required": true }]
    </div>
    
    >> if there is a ~ "values": [] ~ property, the items will be used to build a dropdown list
    
 */
var EvessioCreditsReplicator = (function(config, instance) {
    var self = this;
    self.formSelector = $(instance); // main container for all elements
    self.conf = config;
    self.rootIndex = config.rootIndex; //'{{ index }}_grp_{{ group_index }}_{{ parent_id }}';
    self.dataField = self.formSelector.find('#form_' + self.rootIndex);
    //self.creditsConfig = self.formSelector.parent().find('.credits-config');
    
    self.fieldGroup = self.formSelector.closest('.form-group');
    self.creditsConfig = self.fieldGroup.find('.credits-config');
    
    self.creditsTableContainer = self.formSelector.find('#credits_table_' + self.rootIndex);
    self.copyError = self.formSelector.find('#copy_error_' + self.rootIndex);
    self.fieldContainer = self.formSelector.find('#field_cont_' + self.rootIndex);
    self.addButton = self.formSelector.find('#credits_form_add_' + self.rootIndex);
    
    self.copyButton = self.formSelector.find('#credits_copy_' + self.rootIndex);
    self.pasteButton = self.formSelector.find('#credits_paste_' + self.rootIndex);
    
    self.inputFieldsBuilt = false;

    self.defaultFields = [
        { "field": "firstName", "title": "First Name", "required": true },
        { "field": "lastName", "title": "Last Name", "required": true },
        { "field": "role", "title": "Role", "required": true },
        { "field": "company", "title": "Company", "required": true }
    ];
    
    /**
     * Build config based on the JON object saved to 'Default value' in the admin form field UI
     * or use the default
     */
    self.getFieldsConfig = function () {
      var confObject = self.defaultFields;
      var conf = null;
    
      if (self.creditsConfig.length) {
        conf = $.trim(self.creditsConfig.first().text());
      }
    
      if (conf) {
        try {
          confObject = JSON.parse(conf);
        } catch (err) {
          console.error('Cannot read credit config', err.message);
        }
      }
    
      return confObject;
    };
    
    self.creditFields = self.getFieldsConfig();

    self.init = function(){
        if (!self.creditFields || !self.creditFields.length) {
            console.error('CreditsReplicator: no fields config found for', self.rootIndex, self.formSelector[0]);
            return;
          }
        if (self.creditFields){
            self.renderCredits();
            self.buildInputFields();
        }
    }
    
    /**
     * Copy to clipboard
     */
    
    self.clearCopyError = function() {
        self.copyError.html('');
        self.copyError.hide();
    };
    self.showCopyError = function(error){
        self.copyError.html(error);
        self.copyError.show();
    };
    self.copyError.on('click', function (event) {
        event.preventDefault();
        self.clearCopyError();
    });
    self.copyButton.on('click', function (event) {
        self.clearCopyError();
        event.preventDefault();
        var creditsData = self.getCurrentValObj();
        if (creditsData.length){
            dataString = JSON.stringify(creditsData);
            try {
                navigator.clipboard
                    .writeText(dataString)
                    .then(() => {
                        //console.log('COPIED OK');
                    });
            } catch(e) {
                //console.log('Copy & Paste is not supported');
                self.showCopyError('Copy & Paste is not supported');
            }
        }
        else {
            self.showCopyError('Nothing to copy, add values first');
        }
    });
    /**
     * Paste from clipboard
     */
    self.pasteButton.on('click', function(event) {
        event.preventDefault();
        var invalidMsg = 'Invalid data in clipboard - you can only paste here after copying data from a field with the same structure using the <i class="fa fa-fw fa-clipboard"></i>copy button'
        try {
            navigator.clipboard
            .readText()
            .then((cliptext) => {
                    try {
                        val = JSON.parse(cliptext);
                        // validate incoming data against required fields
                        var valid = true;
                        if (val.length){
                            var fields = self.creditFields.map(function(f){ return f.field; });
                            //console.log('REQUIRED', fields);
                            Object.keys(val[0]).forEach(function(key){
                                if (fields.indexOf(key) < 0){
                                    valid = false;
                                    return
                                }
                            });
                            // only operate if we have a valid data structure
                            if (valid){
                                var existingData = self.getCurrentValObj();
                                // if there is existing data - offer confirmation dialogue before overwriting
                                if (existingData.length && confirm('Replace all existing data?') || !existingData.length) {
                                    self.saveToFormField(val);
                                    self.renderCredits();
                                    self.clearCopyError();
                                } 
                            }
                            else {
                                //console.log('invalid structure to paste');
                                self.showCopyError(invalidMsg);
                            }
                        }
                        else {
                            //console.log('nothing to paste');
                            self.showCopyError('Nothin to paste');
                        }
                    } catch(e) {
                        //console.log('invalid JSON structure in clipboard');
                        self.showCopyError(invalidMsg);
                    }
                }
            );
        } catch(e) {
            //console.log('Copy & Paste is not supported');
            self.showCopyError('Copy & Paste is not supported');
        }
    });
    
    /**
     * Check all fields to see if they are required and valid
     */
    self.checkValidity = function(){
        valid = true;
        self.formSelector.find('.credits-input-fields .form-control').each(function() {
            if ($(this).prop('required') && !$(this).val()){
                $(this).addClass('invalid');
                valid = false;
            }
            else {
                $(this).removeClass('invalid');
            }
        });
        return valid;
    };
    
    self.setValidityMessage = function(isValid){
        var messageField = self.formSelector.find('.error-message');
        if (isValid){
            messageField.removeClass('show-message');
        }
        else {
            messageField.addClass('show-message');
        }
    }
    
    /**
     * Click the add fields button
     */
    self.addButton.on('click', function(event) {
        event.preventDefault();
        // only require/validate when user clicks Add
        self.setRequiredState(true);
        var isValid = self.checkValidity();
        self.setValidityMessage(isValid);
        self.setRequiredState(false);
        
        if (isValid){
            var values = {};
            self.formSelector.find('.credits-input-fields .form-control').each(function() {
                var fieldType = this.type || this.tagName.toLowerCase();
                var fieldValue = '';

                if ( fieldType === 'select-one'){
                    fieldValue = $(this).children("option:selected").val();
                }
                else {
                    fieldValue = $(this).val();
                    $(this).val('');
                }
                // strip single and double quotes as the in/output just can't handle escaping effectively
                values[this.name] = fieldValue.replace(/["']/g, '');

            });
            self.addCredit(values)
            self.renderCredits();
        }
        else {
            
            //alert("required fields are missing");
        }
    });
    self.dataField.on('change', function(){
        self.saveToFormField();
        self.renderCredits();
    });
    self.setRequiredState = function(enabled) {
      self.formSelector.find('.credits-input-fields .form-control').each(function() {
        const isReq = $(this).closest('.form-group').data('is-required') === true;
        if (!isReq) return;
        if (enabled) $(this).attr('required', 'required');
        else $(this).removeAttr('required');
      });
    };

    /**
     * create the form fields used to add the instance data
     */
    self.buildInputFields = function(){
        if (self.inputFieldsBuilt){
            return;
        }
        var formHTML = '';
        var disabledHTML = self.conf.readonly ? ' readonly="readonly"' : '';
        var otherWatchers = [];
        self.creditFields.forEach(function(field, idx){
            formHTML += `<div class="form-group" data-is-required="${!!field.required}" style="padding: 4px 2px; min-width: 130px;">`;
            
            //requiredStr = field.required ? 'required="true"' : '';
            requiredStr = ''; // we will toggle required only when needed
            requiredAsterisk = field.required ? '*' : '';
                
            // if the field has a 'values' field - expect an array and build a dropdown
            if (field.values && Array.isArray(field.values)){
                
                formHTML += '<select class="form-control" id="select-'+ self.rootIndex+'-'+idx+'" style="width: 100%;" name="'+field.field+'" '+requiredStr+disabledHTML+'>';
                if(field.addTitleOption) {
                    var placeHoldername = field.title + (field.required ? '*' : '');
                    formHTML += '<option value="" selected>'+placeHoldername+'</option>';
                }
                field.values.forEach(function(option){
                   formHTML += '<option id="'+ field.field +'" value="'+option+'">'+option+'</option>' 
                });
                formHTML += '</select>';

            }
            // build a regular textbox
            else {
                formHTML += '<input type="text" class="form-control note-input" style="width: 100%;" name="'+field.field+'" id="credits-' + self.rootIndex + '-' + idx + '-' + field.field + '" placeholder="'+field.title+requiredAsterisk+'" '+requiredStr+disabledHTML+'>';
            }
            formHTML += '</div>';
        });
        self.fieldContainer.html($(formHTML));
        //self.buildOtherWatchers(otherWatchers);
        self.inputFieldsBuilt = true;
    }
    
    self.buildOtherWatchers = function(otherList){
        otherList.forEach(function(otherObj){
            self.otherHander(otherObj.ddId, otherObj.otherId)
        });
    }
    
    self.otherHander = function(ddId, otherId){
        $("#"+ddId).change(function() {
          if ($(this).find("option:selected").attr("id") == otherId) {
                $("#alt-"+otherId).show();
          } 
    });
    }
    
    /**
     * build the HTML table row for a single credit
     */
    self.buildPersonRow = function(person, id, idx){
        var pHTML = '<div class="replicator-row" style="display: flex; border-bottom: solid 1px #DDDDDD; background-color: #FFFFFF;">';
        pHTML += '<div class="replicator-fields" style="display: flex; flex: 1;">';
        
        self.creditFields.forEach(function(fieldDef){
            pHTML += '<div style="flex: 1; padding: 2px 4px;">'+person[fieldDef.field]+'</div>';
        });
        pHTML += '</div>';
        pHTML += '<div class="replicator-controls" style="width: 75px;">';
        pHTML += '<span style="display: inline-block; padding-right: 12px;"><a href="javascript:void(0);" class="field-move-up"><i class="fa fa-fw fa-arrow-up" aria-hidden="true"></i></a>';
        pHTML += '<a href="javascript:void(0);" class="field-move-down"><i class="fa fa-fw fa-arrow-down" aria-hidden="true"></i></a></span>';
        pHTML += '<a href="javascript:void(0);" class="credit-remove"><i class="fa fa-fw fa-trash" aria-hidden="true"></i></a>';
        pHTML += '</div></div>';
        return pHTML;
    }
    
    /**
     * prepare data for saving - turn the JSON into a regular string
     */
    self.saveToFormField = function(data){
        var dataString = null;
        var creditsData = data || self.getCurrentValObj();
        if (creditsData.length){
            dataString = JSON.stringify(creditsData);
        }
        self.dataField.val(dataString);
        setTimeout(function(){
            self.dataField.focus();
            self.dataField.blur();
        },1);
    }
    /**
     * get the current form field value and parse to return an object
     */
    self.getCurrentValObj = function(){
        var creditsData = self.dataField.val();
        var val = [];
        if (creditsData){
            try {
                val = JSON.parse(creditsData);
                if (typeof val === 'string'){
                    val = JSON.parse(val);
                }
            }
            catch(err) {
                console.error('Cannot read credit config', err.message);
            }
        }
        return val
    }
    /**
     * Move row up or down
     */ 
    self.moveItem = function(currentIdx, nextIdx){
        var currentVal = self.getCurrentValObj();
        var toMove = currentVal.splice(currentIdx, 1)[0];
        currentVal.splice(nextIdx, 0, toMove);
        self.saveToFormField(currentVal);
        self.renderCredits();
    };
    
    /**
     * Render the HTML table for the credits data
     */
    self.renderCredits = function(){
        var creditsData = self.getCurrentValObj();
        if (creditsData.length){
            
            var credits = '<div class="replicator-row header" style="display: flex; border-bottom: solid 1px #DDDDDD; background-color: #EEEEEE; font-weight: bold; margin-top: 9px">';
            credits += '<div class="replicator-fields header" style="display: flex; flex: 1;">';
        
            self.creditFields.forEach(function(fieldDef){
                credits += '<div style="flex: 1; padding: 2px 4px;">'+fieldDef.title+'</div>'
            });
            credits += '</div>';
            credits += '<div class="replicator-controls" style="width: 75px;"></div>';
            credits += '</div>';
            creditsData.forEach(function(person, idx){
                var id = self.rootIndex + '_' + idx;
                credits += self.buildPersonRow(person, id, idx);
            });
            
            self.creditsTableContainer.html('');
            self.creditsTableContainer.html($(credits));
            
            self.creditsTableContainer.find('.credit-remove').each(function(idx, c){
                $(c).on('click', function(){
                   self.removeCredit(idx);
                });
            });
            
            self.creditsTableContainer.find('.field-move-up').each(function(idx, c){
                if (idx > 0){
                    $(c).on('click', function(){
                       self.moveItem(idx, idx-1);
                    });
                }
                else {
                    $(c).find('i').removeClass('fa-arrow-up');
                }
            });
            
            self.creditsTableContainer.find('.field-move-down').each(function(idx, c){
                if (idx < (creditsData.length-1)){
                    $(c).on('click', function(){
                       self.moveItem(idx, idx+1);
                    });
                }
                else {
                    $(c).find('i').removeClass('fa-arrow-down');
                }
            });
        }
        else {
            self.creditsTableContainer.html('');
        }
    }

    /**
     * Update the credits by adding a new set fo fields
     */
    self.addCredit = function(data){
        var currentVal = self.getCurrentValObj();
        currentVal.push(data);
        self.saveToFormField(currentVal);
    }
    /**
     * Remove an individual credit from the list
     */
    self.removeCredit = function(idx){
        var currentVal = self.getCurrentValObj();
        currentVal.splice(idx, 1);
        self.saveToFormField(currentVal);
        self.renderCredits();
    }
    
    // initialise this instance
    self.init();
});

$(document).ready(function(){
    var instances = {};
    function buildReplicators(){
        $('.credits-form-container').each(function(cform){
           //var formSubmissionId = $(this).parent().siblings('input.form-submission-id').val();
           var formSubmissionId = $(this).closest('form.ev-form').find('input.form-submission-id').first().val();
           var idx = $(this).data('rootIndex');
           var readonly = $(this).data('readonly') || false;
           var iid = idx + '~' + formSubmissionId;
           var config = {
               rootIndex: idx,
               readonly: readonly
           }
           if (!instances[iid]){
               // log indexes which are initiated to prevent duplicate instances
               var cInstance = new EvessioCreditsReplicator(config, this);
               instances[iid] = true;
           }
        });
    }
    // listen for new product added to basket and init new items
    $('body').on('afterProductAdd', buildReplicators);
    
    // init all on page load
    setTimeout(function(){
        buildReplicators();
    },0);
});;

// --- performance helpers (ES5) ---
var _supportsPassive = false;
try {
    var opts = Object.defineProperty({}, 'passive', { get: function () { _supportsPassive = true; }});
    window.addEventListener('testPassive', null, opts);
    window.removeEventListener('testPassive', null, opts);
} catch (e) {}

function throttle(fn, wait) {
    var last = 0, timeout, context, args;
    return function () {
        var now = Date.now();
        context = this; args = arguments;
        if (last && now < last + wait) {
            clearTimeout(timeout);
            timeout = setTimeout(function () {
                last = now;
                fn.apply(context, args);
            }, last + wait - now);
        } else {
            last = now;
            fn.apply(context, args);
        }
    };
}

function debounce(fn, wait) {
    var t;
    return function () {
        var ctx = this, args = arguments;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
}

function nextFrame(fn){
    if (window.requestAnimationFrame){
        return window.requestAnimationFrame(fn);
    }
    return setTimeout(fn, 16);
}

// tiny placeholders (no network request)
var LAZY_PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='; // 1x1 transparent gif
var LAZY_BG_PLACEHOLDER = 'data:image/svg+xml;utf8,<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="100%" height="100%" fill="%23f2f2f2"/><path d="M0 24 L12 14 L20 22 L28 10 L32 14 L32 32 L0 32 Z" fill="%23e0e0e0"/></svg>';

// --- lazy loader for images & background images ---
var LazyMedia = (function(){
    // items: imgs with src; and .panel-image with inline background-image
    function parseBgUrl(bg){
        if (!bg) { return null; }
        // expected: url("...") or url(...)
        var match = /url\((['"]?)(.*?)\1\)/.exec(bg);
        return match && match[2] ? match[2] : null;
    }

    function prepare(){
        // convert <img> to lazy where possible
        $('.ev-exhibitor-list img').each(function(){
            var $img = $(this);
            if ($img.attr('data-lazy-prepared')) { return; }
            // add native hints
            if (!$img.attr('loading')) { $img.attr('loading', 'lazy'); }
            if (!$img.attr('decoding')) { $img.attr('decoding', 'async'); }
            // If image is far below the fold, move src -> data-src to defer request
            // Only do this if not currently in (or near) viewport to avoid flicker
            if ($img.attr('src')) {
                var rect = this.getBoundingClientRect();
                var isVisible = $img.is(':visible');
                // Treat elements inside hidden tabs/containers as far from viewport
                var nearViewport = isVisible && (rect.top <= (window.innerHeight * 1.5) && rect.bottom >= - (window.innerHeight * 0.5));
                if (!nearViewport) {
                    var original = $img.attr('src');
                    // Avoid re-writing if already prepared
                    if ($img.attr('data-src') !== original) {
                        $img.attr('data-src', original);
                    }
                    // If author provided a placeholder, use it; otherwise, use a tiny data URI
                    var ph = $img.attr('data-placeholder') || LAZY_PLACEHOLDER;
                    $img.attr('src', ph);
                }
            }
            $img.attr('data-lazy-prepared', '1');
        });

        // convert .panel-image inline background images to lazy
        $('.ev-exhibitor-list .panel-image').each(function(){
            var $el = $(this);
            if ($el.attr('data-lazy-prepared')) { return; }
            var bg = $el.css('background-image');
            var url = parseBgUrl(bg);
            var isVisible = $el.is(':visible');
            if (url && !isVisible) {
                $el.attr('data-bg', url);
                var bgPh = $el.attr('data-placeholder') || ('url(' + LAZY_BG_PLACEHOLDER + ')');
                $el.css('background-image', bgPh);
                $el.addClass('bg-lazy'); // optional hook for placeholder styles
                $el.attr('data-lazy-prepared', '1');
            } else if (url && isVisible) {
                // Visible tile: let native lazy-loading handle it; still mark prepared to allow IO fallback
                $el.attr('data-lazy-prepared', '1');
            }
        });
    }

    function reveal(el){
        var $el = $(el);
        if ($el.is('img')) {
            var ds = $el.attr('data-src');
            if (ds && $el.attr('src') !== ds) {
                $el.attr('src', ds);
            }
        } else if ($el.hasClass('panel-image')) {
            var bg = $el.attr('data-bg');
            if (bg) {
                $el.removeClass('bg-lazy');
                $el.css('background-image', 'url(' + bg + ')');
            }
        }
    }

    var observer;
    function createObserver(){
        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver(function(entries){
                for (var i = 0; i < entries.length; i++){
                    var e = entries[i];
                    if (e.isIntersecting || e.intersectionRatio > 0) {
                        reveal(e.target);
                        observer.unobserve(e.target);
                    }
                }
            }, { rootMargin: '200px 0px', threshold: 0.01 });
        }
    }

    function observeAll(){
        if (observer) {
            $('.ev-exhibitor-list img[data-lazy-prepared], .ev-exhibitor-list .panel-image[data-lazy-prepared]').each(function(){
                var el = this;
                if ($(el).is('img')) {
                    var $img = $(el);
                    var ds = $img.attr('data-src');
                    var s = $img.attr('src');
                    // If there's no data-src, nothing to lazy load. If src already equals data-src, it's loaded.
                    if (!ds || (s && s === ds)) { return; }
                } else if ($(el).hasClass('panel-image')) {
                    if (!$(el).attr('data-bg')) { return; }
                }
                observer.observe(el);
            });
        }
    }

    // Fallback: scroll/resize handler
    var checkInView = throttle(function(){
        var wh = window.innerHeight || document.documentElement.clientHeight;
        var wt = (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop);
        var wb = wt + wh + 200; // 200px prefetch
        $('.ev-exhibitor-list img[data-lazy-prepared], .ev-exhibitor-list .panel-image[data-lazy-prepared]').each(function(){
            var rect = this.getBoundingClientRect();
            var top = rect.top + wt;
            var bottom = rect.bottom + wt;
            if (bottom >= (wt - 100) && top <= wb) {
                reveal(this);
                // If it's an img and now src === data-src, or a bg and data-bg consumed, stop tracking
                if ($(this).is('img')) {
                    var ds = $(this).attr('data-src');
                    if (!ds || $(this).attr('src') === ds) { $(this).removeAttr('data-lazy-prepared'); }
                } else {
                    $(this).removeAttr('data-lazy-prepared');
                }
            }
        });
    }, 100);

    function bindFallback(){
        if (!('IntersectionObserver' in window)) {
            window.addEventListener('scroll', checkInView, _supportsPassive ? {passive:true} : false);
            window.addEventListener('resize', checkInView);
        }
    }

    function kick(){
        prepare();
        if (!observer && 'IntersectionObserver' in window){ createObserver(); }
        if (observer){ observeAll(); }
        else { bindFallback(); checkInView(); }
        // Ensure catalogue images are also prepared/observed (list & masonry)
        $('.ev-exhibitor-list .catalogue-item-image img').each(function(){
            var $img = $(this);
            if (!$img.attr('data-lazy-prepared')) {
                // mark and prepare like in the main loop
                if (!$img.attr('loading')) { $img.attr('loading', 'lazy'); }
                if (!$img.attr('decoding')) { $img.attr('decoding', 'async'); }
                if ($img.attr('src')) {
                    var rect = this.getBoundingClientRect();
                    var isVisible = $img.is(':visible');
                    var nearViewport = isVisible && (rect.top <= (window.innerHeight * 1.5) && rect.bottom >= - (window.innerHeight * 0.5));
                    if (!nearViewport) {
                        var original = $img.attr('src');
                        $img.attr('data-src', original);
                        var ph = $img.attr('data-placeholder') || LAZY_PLACEHOLDER;
                        $img.attr('src', ph);
                    }
                }
                $img.attr('data-lazy-prepared', '1');
            }
        });
        // If IO exists, observe any catalogue images just marked
        if (observer) {
            $('.catalogue-item-image img[data-lazy-prepared]').each(function(){ observer.observe(this); });
        }
    }

    // public api
    return {
        kick: kick,
        revealWithin: function($root){
            // reveal any newly shown elements inside a container (after filters)
            $root.find('img[data-src]').each(function(){ reveal(this); });
            $root.find('.panel-image[data-bg]').each(function(){ reveal(this); });
        }
    };
})();

var exhibitorUtils = {

    // expect list of required params
    getParams: function(params){
        if (!Array.isArray(params) || !params.length){
            return {};
        }
        var keyVals = {};
        var returnVals = {};
        var sPageURL = window.location.search.substring(1);
        if (!sPageURL){
            return;
        }
        var sURLVariables = sPageURL.split('&');
        for (var i = 0; i < sURLVariables.length; i++) {
            var sKeyVal = sURLVariables[i].split('=');
            keyVals[sKeyVal[0]] = sKeyVal[1];
        }
        // map required params against existing URL params if there is a value
        for (var p = 0; p < params.length; p++) {
            if (keyVals[params[p]]){
                returnVals[params[p]] = keyVals[params[p]];
            }
        }

        return returnVals;
    },
    getViewParams: function(){
        var exhibViewParams = {};
        var sPageURL = window.location.search.substring(1);
        if (!sPageURL){
            return;
        }
        var sURLVariables = sPageURL.split('&');
        for (var i = 0; i < sURLVariables.length; i++) {
            var sKeySchedVal = sURLVariables[i].split('=');
            var viewParam = sKeySchedVal[0];
            var val = sKeySchedVal[1];

            exhibViewParams[viewParam] = val;
        }
        return exhibViewParams;
    },

    // set url params for initial state of schedule view
    // if paramVal is null, remove param
    updateURLParameter: function(param, paramVal){
        var url = window.location.href;
        var newAdditionalURL = "";
        var tempArray = url.split("?");
        var baseURL = tempArray[0];
        var additionalURL = tempArray[1];
        var temp = "";
        if (additionalURL) {
            tempArray = additionalURL.split("&");
            for (var i=0; i<tempArray.length; i++){
                if(tempArray[i].split('=')[0] !== param){
                    newAdditionalURL += temp + tempArray[i];
                    temp = "&";
                }
            }
        }

        var newParam = (paramVal) ? '&' + param + "=" + encodeURIComponent(paramVal) : '';
        return baseURL + "?" + newAdditionalURL + newParam;
    },
    updateURL: function(param, paramVal){
        window.history.replaceState('', '', exhibitorUtils.updateURLParameter(param, paramVal));
    },
    clearURL: function(){
        var url = window.location.href;
        var tempArray = url.split("?");
        var baseURL = tempArray[0];
        window.history.replaceState('', '', baseURL);
    }
};

$(document).ready(function(){
    // init lazy loading early (will convert below-the-fold media)
    LazyMedia.kick();

    var $doc = $(document);
    var $win = $(window);
    var $body = $('body');
    var hashValue = window.location.hash;
    // active tab from url param
    if (hashValue && (hashValue.indexOf('exhibitors-tab') !== -1 || hashValue.indexOf('products-tab') !== -1)) {
        var hashValue = window.location.hash;

        var qry = hashValue.split('?');
        var tabName = qry[0].substring(1);

        var activeTab = $('.'+tabName);
        if (activeTab) {
            activeTab.closest('ul').find('a').each(function(idx, a){ $(a).removeClass('btn-primary'); });
            activeTab.siblings().each(function(){ $(this).removeClass('active')});

            $('.exhibitor-tabs a[href="'+hashValue+'"]').tab('show');
            // init isotope for visible tab only after showing it
            setTimeout(function(){ isotopeLayouts(); refreshLayouts(); LazyMedia.kick(); }, 0);
            activeTab.find('a').addClass('btn-primary');
            activeTab.addClass('active');
        }
    }
    var gotGrid = $('.isotope-exhibitor-grid').length;

    function hideItem(item){
        if (gotGrid){
            item.parent().hide();
        }
        else {
            item.hide();
        }

    }
    function showItem(item){
        if (gotGrid){
            item.parent().show();
        }
        else {
            item.show();
        }
    }

    // List filtration
    function filterExhibitorItems(tab, filter){
        tab.find('.exhibitor').each(function(idx, item){
            var row = $(item);
            showItem(row);

            var rowData = row.find('.filter-data');

            if (rowData){
                if (filter.name){
                    var name = rowData.find('.name-filter-data').text().toLowerCase();
                    if (name.indexOf(filter.name.toLowerCase()) < 0){
                        hideItem(row);
                    }
                }

                if (filter.link && filter.link.toLowerCase() !== 'all'){
                    var name = rowData.find('.name-filter-data').text().toLowerCase();
                    if (!name.startsWith(filter.link.toLowerCase())){
                        hideItem(row);
                    }
                }

                if(filter.categories && filter.categories.length){
                    var categories = [];
                    rowData.find('.categories-filter-data span').each(function(idx, obj) { categories.push($(obj).text()); });

                    if(_.intersection(filter.categories, categories).length < 1){
                        hideItem(row);
                    }
                }

                if(filter.tags && filter.tags.length){
                    var tags = [];
                    rowData.find('.tags-filter-data span').each(function(idx, obj) { tags.push($(obj).text()); });

                    if(_.intersection(filter.tags, tags).length < 1){
                        hideItem(row);
                    }
                }
            }
        });

        if (filter.name && filter.name !== ''){
            exhibitorUtils.updateURL('name__contains', filter.name);
        }
        if (filter.categories && filter.categories.length){
            exhibitorUtils.updateURL('category', filter.categories.join(','));
        }
        tab.find('.records-counter').text(tab.find('.exhibitor:visible').length);
        LazyMedia.kick();
        refreshLayouts();
    }

    $doc.on('click', '.filter-button', function(event) {
        var tab = $(this).closest('.tab-pane');
        // if tabs found - prevent submission and filter client-side, otherwise use server-side filtration
        if (tab.length){
            event.preventDefault();
        }
        var filter = {};
        var clear = $(this).hasClass('clear-filter');
        if (clear) exhibitorUtils.clearURL();
        var searchTbx = tab.find('input.search-name');
        if (searchTbx.length){
            if(clear){
                searchTbx.val('');
            }
            filter.name = searchTbx.val();
        }
        var searchCategory = tab.find('.type-category');
        if (searchCategory.length){
            if(clear){
                searchCategory.find('.filter-checkbox').each(function(idx, obj) {
                    $(obj).removeClass('active');
                    $(obj).find(':checked').prop('checked', false);
                });
            }
            filter.categories = [];
            searchCategory.find(':checked').each(function() { filter.categories.push(this.value); });
        }
        var searchTags = tab.find('.type-tags');
        if (searchTags.length){
            if(clear){
                searchTags.find('.filter-checkbox').each(function(idx, obj) {
                    $(obj).removeClass('active');
                    $(obj).find(':checked').prop('checked', false);
                });
            }
            filter.tags = [];
            searchTags.find(':checked').each(function() { filter.tags.push(this.value); });
        }
        filterExhibitorItems(tab, filter);
        LazyMedia.kick();
        tab.find('a.filter-az-link').removeClass('active');
    });

    $doc.on('click', 'a.filter-az-link', function(event){
        var link = $(this);
        var tab = link.closest('.tab-pane');
        // if tabs found - prevent submission and filter client-side, otherwise use server-side filtration
        if (tab.length){
            event.preventDefault();
        }
        tab.find('a.filter-az-link').removeClass('active');
        link.addClass('active');
        filterExhibitorItems(tab, {link: link.text()});
        LazyMedia.kick();
    });

    $('.exhibitor-tabs').on('click', '.exhibitors-tab, .products-tab', function(){
        var $li = $(this);
        var $ul = $li.closest('ul');
        $ul.find('a').removeClass('btn-primary');
        $li.find('a').addClass('btn-primary');
        var nameHash = $li.data('name');
        window.location.hash = nameHash;
        // when tab changes, init isotope for the active tab only
        setTimeout(function(){
            isotopeLayouts();
            refreshLayouts();
            LazyMedia.kick();
        }, 0);
    });

    $doc.on('click', '.ev-exhibitor-list .filter-checkbox', function(){
        var cat = $(this);
        var checkbox = cat.find('input[type="checkbox"]');
        cat.toggleClass('active');
        checkbox.prop("checked", !checkbox.prop("checked"));
    });

    var refreshLayouts = debounce(function(){
        nextFrame(function(){
            $('.tab-pane.active .isotope-exhibitor-grid').each(function(){
                $(this).isotope('layout');
            });
            // when items become visible after layout, try to reveal lazy media
            LazyMedia.kick();
        });
    }, 120);

    function initIsotope($iGrid){
        if ($iGrid.data('isotope-init')) { return; }
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry';
        if (gutter > 0){
            $('.isotope-exhibitor-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }
        $iGrid.isotope ({
            layoutMode: layoutMode,
            itemSelector: '.isotope-exhibitor-grid .grid-item',
            percentPosition: true,
            transitionDuration: 0,
            masonry: { columnWidth: '.isotope-exhibitor-grid .grid-sizer' },
            fitColumns: { columnWidth: '.isotope-exhibitor-grid .grid-sizer' },
            fitRows: { columnWidth: '.isotope-exhibitor-grid .grid-sizer' }
        });
        $iGrid.imagesLoaded().progress(function(){ $iGrid.isotope('layout'); LazyMedia.kick(); });
        // expand/collapse inside isotope
        $iGrid.on('click', '.showhide-row', function () {
            var gridItem = $(this);
            var thisShowHide = gridItem.siblings('.exhibitor-showhide');
            if (thisShowHide.is(':hidden')) {
                thisShowHide.show();
                $iGrid.isotope('layout');
                LazyMedia.kick();
                gridItem.parents('.exhibitor').addClass('selected');
            } else {
                thisShowHide.slideUp(300, function() {
                    $iGrid.isotope('layout');
                    LazyMedia.kick();
                    gridItem.parents('.exhibitor').removeClass('selected');
                });
            }
            // reveal any lazy content that became visible
            LazyMedia.revealWithin(gridItem.closest('.exhibitor'));
        });
        $iGrid.data('isotope-init', true);
    }

    function isotopeLayouts(){
        // initialize only visible tab's grids
        $('.tab-pane.active .isotope-exhibitor-grid').each(function(){ initIsotope($(this)); });
    }
    // init only for visible tab now
    isotopeLayouts();

    // filter based on URL param on load
    var scheduleViewParams = exhibitorUtils.getViewParams();
    if (scheduleViewParams && (scheduleViewParams['category'] || scheduleViewParams['name__contains'])){
        paramCategory = decodeURIComponent(scheduleViewParams['category']) || '';
        paramName = scheduleViewParams['name__contains'] || '';
        paramFilter = {
            name: paramName,
            categories: paramCategory.split(',')
        }

        $('#exhibitors-tab').each(function(){
           var tab = $(this);
            filterExhibitorItems(tab, paramFilter);

            var searchCategory = tab.find('.type-category');
            if (searchCategory.length && paramFilter.categories.length){

                searchCategory.find('.filter-checkbox').each(function(idx, obj) {
                    var cat = $(obj);
                    var cb = cat.find('input');

                    if ( paramFilter.categories.indexOf(cb.val()) > -1 ){
                        cat.addClass('active');
                        cb.prop('checked', true);
                    }
                });
            }
            var searchTbx = tab.find('input.search-name');
            if (searchTbx.length && paramFilter.name){
                searchTbx.val(paramFilter.name);
            }

            LazyMedia.kick();

        });
    }

});;
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

$(document).ready(function(){
    
    // list style based on URL param
    var listType = getUrlParameter('catalogue-list-style') || 'list';
    var tileHeight = getUrlParameter('tile-height') || null;
    var bsColValue = parseInt(getUrlParameter('catalogue-cols')) || 3;

    $('.exhibitor-records .catalogue-products.' + listType).css('display', 'block');
    if (listType === 'masonry'){
        $('.isotope-exhibitor-grid.catalogue-items').before('<style type="text/css">.catalogue-product.masonry{ min-height:'+tileHeight+'px;}</style>');
        if (bsColValue !== 3) {
            $('.grid-sizer.masonry').removeClass('grid-cols-3').addClass('grid-cols-'+bsColValue);
            $('.grid-item.masonry').each(function(){
                $(this).removeClass('grid-cols-3').addClass('grid-cols-'+bsColValue);
            });
        }
        $('.isotope-exhibitor-grid').isotope('layout');
    }
    
    // exhibitor contact form
    var contactWrapper = $('.ev-exhibitor-contact-form-wrapper');
    if (contactWrapper.length) {
        $('.ev-exhibitor-contact-button').show();
        $('#ev-exhibitor-contact-modal').on('shown.bs.modal', function () {
            resizeEmbedded($(this)); // from Pop-up - simple
        });
    }
    var modalElementExhibitor = $("#ev-exhibitor-contact-modal");
    var modalButtonExhibitor = $('.ev-exhibitor-contact-button');
    //console.log('modalButton', modalButtonExhibitor.length, 'modalElement', modalElementExhibitor.length);
    if (modalElementExhibitor.length){
        modalButtonExhibitor.on('click', function(){
            console.log('modalButton click');
            if (!(modalElementExhibitor.data('bs.modal') || {}).isShown){
                modalElementExhibitor.modal('show');
            }
        });
    }

});
;
$(document).ready(function() {

    $('.category-toggle').click(function () {
        var catButton = $(this);
        var catTarget = $('#' + catButton.data('target'));

        if (catTarget.hasClass('c-open')) {
            catTarget.slideUp(300, function () {
                catTarget.trigger('category:collapsed');
            });
        }
        else {
            catTarget.slideDown(300, function () {
                catTarget.trigger('category:expanded');
            });
        }
        catButton.find('i').toggleClass('fa-chevron-down fa-chevron-up');
        catTarget.toggleClass('c-open c-closed');
        // size elements on open/close
        var grid = catTarget.find('.isotope-shortlist-grid');
        if (grid.length > 0){
            grid.isotope('layout');
        }
        var $owl = catTarget.find('.owl-carousel');
        if ($owl.data('owlCarousel')) {
            $owl.data('owlCarousel').onThrottledResize();
        }
    });

    $('.nomination-list').on('click', '.nomination.list.has-custom', function () {
        var listItem = $(this);
        var thisShowHide = listItem.find('.nomination-showhide');
        if (thisShowHide.is( ":hidden" )) {
            thisShowHide.slideDown(300);
            listItem.addClass('selected');
        }
        else {
            thisShowHide.slideUp(300, function() {
                listItem.removeClass('selected');
            });
        }
    });
    // list grid
    $('.isotope-shortlist-grid').each(function(index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry

        if (gutter > 0){
            $('.isotope-shortlist-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }

        $iGrid.imagesLoaded( function() {
            $iGrid.isotope ({
                layoutMode: layoutMode,
                itemSelector: '.isotope-shortlist-grid .grid-item',
                percentPosition: true,
                masonry: {
                    columnWidth: '.isotope-shortlist-grid .grid-sizer'
                },
                fitColumns: {
                    columnWidth: '.isotope-shortlist-grid .grid-sizer'
                }
            });
            $iGrid.isotope('layout');
        });

        $iGrid.on('click', '.grid-item', function () {
            var gridItem = $(this);
            var thisShowHide = gridItem.find('.nomination-showhide');
            if (thisShowHide.is( ":hidden" )) {
                thisShowHide.show();
                $iGrid.isotope('layout');
                gridItem.find('.nomination').addClass('selected');
            }
            else {
                thisShowHide.slideUp(300, function() {
                   $iGrid.isotope('layout');
                   gridItem.find('.nomination').removeClass('selected');
                });
            }
        });
    });
});


$(document).ready(function(){
	function initCaptcha(modalBody){
      var grwidget = modalBody.find(".g-recaptcha");
    
      if (grwidget.length > 0){
        var id = grwidget.attr("id");
        if (!id) {
          id = "grwidget-" + Date.now() + "-" + Math.floor(Math.random()*100000);
          grwidget.attr("id", id);
        }
        if (window.grecaptcha && typeof grecaptcha.render === 'function') {
          grecaptcha.render(id, { 'sitekey' : grwidget.attr("data-sitekey") });
        }
      } else {
        var imgCaptcha = modalBody.find('.form-group.captcha');
        updateCaptcha(imgCaptcha);
      }
    }

	function showModal(modalTitle, modalHref, nomination_uuid, roundUUID, successCallback) {
		html =  '<div id="voteModal" class="modal fade" tabindex="-1" role="dialog" aria-labelledby="confirm-modal" aria-hidden="true">';
		html += '<div class="modal-dialog">';
		html += '<div class="modal-content">';
		html += '<div class="modal-header">';
		html += '<a class="close" data-dismiss="modal">×</a>';
		html += '<h4 id="modal-heading"></h4>';
		html += '</div>';
		html += '<div class="modal-body">';
		html += '</div>';
		html += '</div>';  // content
		html += '</div>';  // dialog
		html += '</div>';  // modalWindow

		$('body').append(html);

		$("#voteModal #modal-heading").html(modalTitle);
		var modalBody = $("#voteModal .modal-body");
		modalBody.html("Content loading please wait...");

		$("#voteModal").modal('show');

		// load the true modal content (page) from the server

		modalBody.load(modalHref, function(response, status, xhr) {
			if (status == "success") {
				onFormLoaded(modalBody, '../forms/' + roundUUID + '/' + nomination_uuid + '/vote');
			}
		});

		function onFormLoaded(container, submitUrl){
			var submitBtn = container.find(".submit-loading-button");
			if(submitBtn.length === 0){
				container.find('form').append('<button type="submit" class="btn btn-default submit-loading-button btn-primary">Vote</button>');
			}

			submitBtn.addClass("btn-primary");
			var modalForm = container.find("form");

			initCaptcha(container);
			initFormControls(modalForm);

			modalForm.submit(function(event) {
				event.preventDefault();

				if($(this).valid()){
					container.load(submitUrl, $(this).serializeArray(), function(response, status, xhr) {
						if (status == "error" || response.indexOf("<body") >= 0) {
							container.html('<h3 class="content-title text-left">Sorry, there has been a problem</h3><p>Please close this dialog and try again.</p>');
						} else {
							if(response.indexOf("<form") >= 0){
								container.html(response);
								onFormLoaded(container, submitUrl);
							}
							else{
								successCallback(container);
							}
						}
					});
				}

				return false;
			});
		}

		// remove modal when it is closed
		$('#voteModal').on('hidden.bs.modal', function (e) {
			$(this).remove();
		});
	}

	$('.vote-btn').click(function(event){
		var nomination_uuid = $(this).data('nomination-uuid');
		var roundUUID = $(this).data('uuid');
		var votingScheme = $(this).closest('.ev-awards-shortlist').data('voting-scheme');
		var voteBtn = $(this);

		showModal('Vote!', '../forms/' + roundUUID + '/voting', nomination_uuid, roundUUID,function(modalBody){
			// show thank you message in modal
			modalBody.html('<h3>Thank you for voting!</h3>');

			// disable all Vote buttons either in category or whole Shortlist
			var nomGroupSelector = votingScheme === 'VotePerCategory' ? '.category' : (votingScheme === 'VotePerRound' ? '.ev-awards-shortlist' : '.nomination');
			voteBtn.closest(nomGroupSelector).find('.vote-btn').attr("disabled", "disabled");
		});
	});
});
;
var imgExtensions = ["png", "jpeg", "jpg", "gif"];
var templateStr = `<div class="qq-uploader-selector qq-uploader qq-gallery" qq-drop-area-text="No selected file">
    <div class="qq-upload-drop-area-selector qq-upload-drop-area" qq-hide-dropzone> 
        <span class="qq-upload-drop-area-text-selector"></span> 
    </div>
    <div class="qq-upload-button-selector qq-upload-button">
        <div>Upload a file</div>
    </div>
    <span class="qq-drop-processing-selector qq-drop-processing">
        <span>Processing dropped files...</span>
        <span class="qq-drop-processing-spinner-selector qq-drop-processing-spinner"></span>
    </span>
    <ul class="qq-upload-list-selector qq-upload-list" role="region" aria-live="polite" aria-relevant="additions removals">
        <li>
            <span role="status" class="qq-upload-status-text-selector qq-upload-status-text"></span>
            <div class="qq-progress-bar-container-selector qq-progress-bar-container">
                <div role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" class="qq-progress-bar-selector qq-progress-bar"></div>
            </div>
            <span class="qq-upload-spinner-selector qq-upload-spinner"></span>
            <div class="qq-thumbnail-wrapper">
                <img class="qq-thumbnail-selector" qq-max-size="120" qq-server-scale>
           </div>
            <button type="button" class="qq-upload-cancel-selector qq-upload-cancel">X</button>
            <button type="button" class="qq-upload-retry-selector qq-upload-retry">
                <span class="qq-btn qq-retry-icon" aria-label="Retry"></span>
                Retry
            </button>
            <div class="qq-file-info">
                <div class="qq-file-name">
                    <a class="qq-upload-file-selector qq-upload-file" target="_blank" download></a>
                </div>
                <button type="button" class="qq-btn qq-upload-delete-selector qq-upload-delete">
                    <span class="qq-btn qq-delete-icon" aria-label="Delete"></span>
                </button>
                <button type="button" class="qq-btn qq-upload-pause-selector qq-upload-pause">
                    <span class="qq-btn qq-pause-icon" aria-label="Pause"></span>
                </button>
                <button type="button" class="qq-btn qq-upload-continue-selector qq-upload-continue">
                    <span class="qq-btn qq-continue-icon" aria-label="Continue"></span>
                </button>
            </div>
        </li>
    </ul>
    <dialog class="qq-alert-dialog-selector">
        <div class="qq-dialog-message-selector"></div>
        <div class="qq-dialog-buttons">
            <button type="button" class="qq-cancel-button-selector">Close</button>
        </div>
    </dialog>
    <dialog class="qq-confirm-dialog-selector">
        <div class="qq-dialog-message-selector"></div>
        <div class="qq-dialog-buttons">
            <button type="button" class="qq-cancel-button-selector">No</button>
            <button type="button" class="qq-ok-button-selector">Yes</button>
        </div>
    </dialog>
    <dialog class="qq-prompt-dialog-selector">
        <div class="qq-dialog-message-selector"></div>
        <input type="text">
        <div class="qq-dialog-buttons">
            <button type="button" class="qq-cancel-button-selector">Cancel</button>
            <button type="button" class="qq-ok-button-selector">Ok</button>
        </div>
    </dialog>
</div>`;

function getFileUploadApiUrl() {
    var baseUrl = window.location.protocol + '//' + window.location.host;
    var pathname = window.location.pathname.split('/');
    var eventShortName = pathname[1];
    var lang = pathname[2];

    return baseUrl + '/' + eventShortName + '/' + lang + '/forms/file_response';
}

function initFileUploaders(index, elem) {
    var loaderCtrl = $(elem).find('.fine-uploader-ctrl');
    var productCode = loaderCtrl.parents(".forms") ? loaderCtrl.parents(".forms").data("product-code") : null;
    var formUUID = loaderCtrl.parents("form")[0] ? loaderCtrl.parents("form")[0].id : null;
    
    var baseApiUrl = getFileUploadApiUrl();
    var loaderElement = $(elem).find('.image-uploader, .fine-uploader')[0];
    var oldValueElement = $(elem).find('.old_value');
    var uploader = new qq.FineUploader({
        debug: false, template: "fineuploader-template", element: loaderElement, request: {
            endpoint: productCode ? baseApiUrl + "/" + productCode : baseApiUrl, params: {
                formUUID: formUUID
            }
        }, deleteFile: {
            enabled: true, method: "DELETE", endpoint: baseApiUrl
        }, validation: {
            allowedExtensions: ["png", "jpeg", "jpg", "gif", "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "rtf", "zip", "7z", "mp3", "eps", "ai", "mpeg", "m4a", "wav"],
            itemLimit: 1,
            sizeLimit: 41943040 // 40 MB = 50 * 1024 * 1024 bytes
        }, messages: {
            sizeError: "{file} is too large, maximum file size is 40MB"
        }, thumbnails: {
            placeholders: {
                notAvailablePath: 'https://evessio.s3-eu-west-1.amazonaws.com/admin/img/ico_file.png'
            }
        }, uuidName: "uuid", callbacks: {
            onSubmit: function (id, name) {
                var promise = new qq.Promise();
                loaderCtrl.parent().find(".qq-upload-button-selector").addClass("got-file");
                // return promise so we are non-blocking
                promise.success();
                return promise;
            }, onComplete: function (id, name, response) {
                if (response.success) {
                    var serverPathToFile = response.filePath, $fileItem = $(this.getItemByFileId(id));

                    $fileItem.find(".qq-upload-file").attr("href", serverPathToFile);
                    loaderCtrl.parent().find(".qq-upload-button-selector").addClass("got-file");

                    loaderCtrl.val(response.file_value);
                    loaderCtrl.trigger("change");
                    notificationManager.success("File successfully uploaded");
                    
                    // Trigger a jQuery event with file details
                    $(document).trigger('formFileUploadComplete', {
                        productCode: productCode,
                        formUUID: formUUID,
                        loaderElement: loaderElement
                    });
                
                }
            }, onSubmitDelete: function (id) {
                if (loaderCtrl.attr("required") === "required") {
                    loaderCtrl.val("");
                    loaderCtrl.trigger("change");
                    this.cancel(id);
                    notificationManager.success("Please note: that old file will be saved if you don't choose another file");
                    loaderCtrl.parent().find(".qq-upload-button-selector").removeClass("got-file");
                }
            }, onDeleteComplete: function (id, name, response) {
                loaderCtrl.val("");
                loaderCtrl.trigger("change");
                loaderCtrl.parent().find(".qq-upload-button-selector").removeClass("got-file");
                
                // Trigger a jQuery event with file details
                $(document).trigger('formFileUploadDeleteComplete', {
                    productCode: productCode,
                    formUUID: formUUID,
                    loaderElement: loaderElement
                });

            }
        }
    });
    $(loaderElement).data('fineUploader', uploader);

    var uploaded = loaderCtrl.attr("uploader-hidden");

    if (uploaded !== "") {
        loaderCtrl.val(uploaded);
        // // loaderCtrl.trigger("change");
        oldValueElement.val(uploaded);
        var fileIndex = 0;
        var file = {name: uploaded.split("/").reverse()[0], uuid: uploaded.split("/").reverse()[1]};
        if (imgExtensions.indexOf(uploaded.split(".").reverse()[0]) > -1) {
            file.thumbnailUrl = uploaded;
        }
        uploader.addInitialFiles([file]);

        loaderCtrl.parent().find('.qq-upload-file').attr("href", uploaded);
        loaderCtrl.parent().find(".qq-upload-button-selector").addClass("got-file");

    }
    if (loaderCtrl.data("disabled")) {
        $(elem).find(".qq-upload-delete, .qq-upload-button").hide();
    }

}

$(document).ready(function () {
    $('<script>' + templateStr + '</script>')
        .attr('type', 'text/template')
        .attr('id', 'fineuploader-template')
        .appendTo('body');

    $(".file-upload").each(function (index, elem) {
        initFileUploaders(index, elem);
    });
});
;
$(document).ready(function() {
    $('.header-link').each(function(){
        var linkElem = $(this);
        var url = linkElem.data('link-url');
        var isExternal = linkElem.data('link-external');
        //console.log(isExternal);
        linkElem.on('click', function(){
            if (isExternal === true) {
                var win = window.open(url, '_blank');
                win.focus();
            } else {
                window.location.href = url;
            }
        });
    });
    $('.ev-header').each(function(index) {
        var headerElem = $(this);
        var headerHeight = headerElem.data('header-height'); // || '100%';
        var sizeUnits = headerHeight ? headerHeight.match(/(\d+)(%|px)/) : null;
        var youtubeCode = headerElem.data('youtube-code');
        var youtubeImgAlt = (typeof headerElem.data('img-alt') !== 'undefined') ? headerElem.data('img-alt') : false;
        
        if (sizeUnits && sizeUnits[1] !== 'auto') {
            headerElem.data('setHeight', sizeUnits[1]);
            headerElem.data('units', sizeUnits[2]);
            headerResize(headerElem);
            
            $(window).resize(function() {
                headerResize(headerElem);
            });
        }
        if (youtubeCode && (typeof window.orientation === 'undefined' || youtubeImgAlt === 'false')){
            headerElem.tubular({videoId: youtubeCode, start: 0, repeat: true});
        }
    });
});
function headerResize(header) {
    if (header.data('units') && header.data('units') === '%'){
        sectionHeight = Math.round(parseInt(header.data('setHeight'))/100 * window.innerHeight);
        header.css('height', sectionHeight);
    }
    else if (header.data('units') && header.data('units') === 'px'){
        header.css('height', header.data('setHeight'));
    }
}
;
function unescapeUnicode(str) {
    if (!str){ return '';}
    return str.replace(/\\u([\dA-Fa-f]{4})/g, (match, code) => {
        return String.fromCharCode(parseInt(code, 16));
    });
}

$(document).ready(function() {

    $('.ev-keydate-panel, .date-add-to-calendar-btn').click(function(){ //.ev-keydate, 
        var keyDate = $(this);
        var urlRoot = keyDate.data('urlroot');
        var startdate = moment(keyDate.data('startdate')).format('YYYY-MM-DDTHH:mm:00');
        var enddate = moment(keyDate.data('enddate')).format('YYYY-MM-DDTHH:mm:00');
        enddate = enddate || moment(startdate).add(1, 'hours').format('YYYY-MM-DDTHH:mm:00');

        var post_data = [{
            'uuid': keyDate.data('uuid'),
            'title': unescapeUnicode(keyDate.data('title')),
            'description': unescapeUnicode(keyDate.data('description')),
            'startdate': startdate,
            'enddate': enddate,
            'location': keyDate.data('location'),
            'eventname': unescapeUnicode(keyDate.data('eventname')),
            'timezone': keyDate.data('timezone'),
            'url': window.location.href,
        }];
        //console.log(post_data, JSON.stringify(post_data));
        scheduleUtils.getIcalDownload(urlRoot, { 'events': post_data });

    });
    
    $('.date-add-to-calendar').each(function() {
    	var button = $(this);
    	var myCalendar = evKdCreateCalendar({
            options: {
              	id: button.data('uuid')
            },
    		data: {
    			title: button.data('title'),
    			start: button.data('startdate'),
    			duration: 60,
    			end: button.data('enddate'),
    			uuid: button.data('uuid'),
    			location: button.data('location'),
    			description: button.data('description'),
    			eventname: button.data('eventname'),
    			urlroot: button.data('urlroot'),
    			timezone: button.data('timezone'),
			    buttonlabel: button.data('buttonlabel')
    		}
    	});
    	button.append(myCalendar);
    });
        
});

var EVKD_MS_IN_MINUTES = 60 * 1000;

var evKdFormatTime = function(date) {
	var mydate;
	if (typeof date !== 'string') {
		mydate = date.toISOString().replace(/-|:|\.\d+/g, '');
	} else {
		mydate = date.replace(/-|:|\.\d+/g, '');
	}
	return mydate;
};

var evDateFromString = function(str) {
  var a = $.map(str.split(/[^0-9]/), function(s) { return parseInt(s, 10) });
  return new Date(a[0], a[1]-1 || 0, a[2] || 1, a[3] || 0, a[4] || 0, a[5] || 0, a[6] || 0).getTime();
};

var evKdCalculateEndTime = function(event) {
	return event.end ?
		evKdFormatTime(event.end) :
		evKdFormatTime(new Date(evDateFromString(event.start) + (event.duration * EVKD_MS_IN_MINUTES)));
};

var evKdCalendarGenerators = {
    google: function(event) {
      	var startTime = evKdFormatTime(moment(event.start).format('YYYY-MM-DDTHH:mm:00'));
      	var endTime = evKdFormatTime(moment(evKdCalculateEndTime(event)).format('YYYY-MM-DDTHH:mm:00'));

      	var href = encodeURI([
			'https://www.google.com/calendar/render',
			'?action=TEMPLATE',
			'&text=' + (event.title || ''),
			'&dates=' + (startTime || ''),
			'/' + (endTime || ''),
			'&ctz=' + (event.timezone || ''),
			'&details=' + (event.description || ''),
			'&location=' + (event.location || ''),
			'&sprop=&sprop=name:'
      	].join(''));
      	return '<a class="icon-cal icon-google" target="_blank" href="' +
        	href + '">Google Calendar</a>';
    },

    yahoo: function(event) {
      	var eventDuration = event.end ?
        	new Date((Date.parse(event.end) - Date.parse(event.start))/ EVKD_MS_IN_MINUTES) :
        	event.duration;

      	// Yahoo dates are crazy, we need to convert the duration from minutes to hh:mm
      	var yahooHourDuration = eventDuration < 600 ?
        	'0' + Math.floor((eventDuration / 60)) :
        	Math.floor((eventDuration / 60)) + '';

      	var yahooMinuteDuration = eventDuration % 60 < 10 ?
        	'0' + eventDuration % 60 :
        	eventDuration % 60 + '';

      	var yahooEventDuration = yahooHourDuration + yahooMinuteDuration;

      	// Remove timezone from event time
      	var st;
      	if (typeof event.start !== 'string') {
      		st = evKdFormatTime(new Date(event.start - (event.start.getTimezoneOffset() * EVKD_MS_IN_MINUTES))) || '';
      	} else {
      		st = evKdFormatTime(event.start) || '';
      	}

      	var href = encodeURI([
			'http://calendar.yahoo.com/?v=60&view=d&type=20',
			'&title=' + (event.title || ''),
			'&st=' + st,
			'&dur=' + (yahooEventDuration || ''),
			'&desc=' + (event.description || ''),
			'&in_loc=' + (event.location || '')
      	].join(''));

      	return '<a class="icon-cal icon-yahoo" target="_blank" href="' +
        	href + '">Yahoo! Calendar</a>';
    },

    ics: function(event, eClass, calendarName) {
        var htmlString = '<a class="icon-cal ' + eClass + '" target="_blank" onclick="evKdCalDownload(this)" ' +
							'data-startdate="' + moment(event.start).format('YYYY-MM-DDTHH:mm:00') + '" ' +
							'data-enddate="' + moment(evKdCalculateEndTime(event)).format('YYYY-MM-DDTHH:mm:00') + '" ' +
							'data-uuid="' + event.uuid + '" ' +
							'data-title="' + event.title + '" ' +
							'data-description="' + event.description + '" ' +
							'data-eventname="' + event.eventname + '" ' +
							'data-urlroot="' + event.urlroot + '" ' +
							'data-timezone="' + event.timezone + '" ' +
							'data-location="' + event.location + '" ' +
							'>' + calendarName +'</a>';
      	return htmlString;
    },

    ical: function(event) {
      	return this.ics(event, 'icon-ical', 'Apple Calendar (.ics)');
    },

    outlook: function(event) {
      	return this.ics(event, 'icon-outlook', 'Outlook Calendar (.ics)');
    }
};

var evKdCalDownload = function(elem) {
	var keyDate = $(elem);
	var urlRoot = keyDate.data('urlroot');
	var startdate = keyDate.data('startdate');
	var enddate = keyDate.data('enddate');
	
	var post_data = [{
		'uuid': keyDate.data('uuid'),
		'title': unescapeUnicode(keyDate.data('title')),
		'description': unescapeUnicode(keyDate.data('description')),
		'startdate': startdate,
		'enddate': enddate,
		'location': keyDate.data('location'),
		'eventname':  unescapeUnicode(keyDate.data('eventname')),
		'timezone': keyDate.data('timezone'),
		'url': window.location.href,
	}];
	console.log("evKdCalDownload post_data", post_data);
	scheduleUtils.getIcalDownload(urlRoot, { 'events': post_data });
};

var evKdGenerateCalendars = function(event) {
    return {
		google: evKdCalendarGenerators.google(event),
		//yahoo: evKdCalendarGenerators.yahoo(event),
		ical: evKdCalendarGenerators.ical(event),
		outlook: evKdCalendarGenerators.outlook(event)
    };
};

var evKdValidParams = function(params) {
    return params.data !== undefined && params.data.start !== undefined &&
      	(params.data.end !== undefined || params.data.duration !== undefined);
};

var evKdGenerateMarkup = function(calendars, clazz, calendarId, buttonLabel) {
    var result = document.createElement('div');

    var resultInnerHTML = '<label for="checkbox-for-' +
    	calendarId + '" class="add-to-calendar-checkbox"><i class="fa fa-thumb-tack" aria-hidden="true"></i> ' + buttonLabel + '</label>';
    resultInnerHTML += '<div class="add-to-calendar-services"><input name="add-to-calendar-checkbox" class="add-to-calendar-checkbox" id="checkbox-for-' + calendarId + '" type="checkbox">';

    Object.keys(calendars).forEach(function(services) {
      	resultInnerHTML += calendars[services];
    });

    resultInnerHTML += '</div>';
    result.innerHTML = resultInnerHTML;
    result.className = 'add-to-calendar';
    if (clazz !== undefined) {
      	result.className += (' ' + clazz);
    }

    result.id = calendarId;
    return result;
};

var evKdGetClass = function(params) {
    if (params.options && params.options.class) {
      	return params.options.class;
    }
};

var evKdGetButtonLabel = function(params) {
    if (params.data && params.data.buttonlabel) {
      	return params.data.buttonlabel;
    }
};

var evKdGetOrGenerateCalendarId = function(params) {
    return params.options && params.options.id ?
      	params.options.id :
      	Math.floor(Math.random() * 1000000); // Generate a 6-digit random ID
};

var evKdCreateCalendar = function(params) {
    if (!evKdValidParams(params)) {
      	console.log('Event details missing.');
      	return;
    }

    return evKdGenerateMarkup(evKdGenerateCalendars(params.data),
                          evKdGetClass(params),
                          evKdGetOrGenerateCalendarId(params),
                          evKdGetButtonLabel(params));
};
;
$(document).ready(function(){
    $(".countdown-timer").each(function(){
        $(this).attr('data-due', moment($(this).data('due')).format(''));
        $(this).attr('labelsDays', $(this).data('labels-days'));
        $(this).attr('labelsHours', $(this).data('labels-hours'));
        $(this).attr('labelsMinutes', $(this).data('labels-minutes'));
        $(this).attr('labelsSeconds', $(this).data('labels-seconds'));
        $(this).soon().create();
    });
});
;

  function initDateTimePickers(){
    if ( $.isFunction($.fn.datetimepicker) ) {
        $(".datetimepicker").datetimepicker({
            format: 'l, LT',
        }).on('dp.change', function(e){
            var input = $(this);
            var valid = input.valid();

            var input = $(this);
            var valid = input.valid();
            input.attr('value', moment(input.val()).format());
            input.trigger("change");

        });

        $(".datetimepicker").each(function(){
            var val = $(this).data('value');
            if (val.lendth > 0){
                $(this).val(moment($(this).data('value')).format('l, LT'));
            }
        });
    }
}

 $("document").ready(function(){
  initDateTimePickers();
});;
function checkIsCaptchaValid(form){
   var form_uuid = form.find('input[name="form_uuid"]').val();
   if('invalidCaptcha' in global){
       if(global.invalidCaptcha.indexOf(form_uuid) >= 0){
           form.find('.form-group.captcha, .g-recaptcha').after($('<div class="form-group "><label id="captcha_value-error" class="error" for="captcha_value">Invalid captcha!</label></div>'));
           global.invalidCaptcha.splice(global.invalidCaptcha.indexOf(form_uuid), 1);
        }
   }
}

function appendCaptcha(elem, data){
    elem.find('img.captcha-img').attr('src', data['captcha_image']);
    elem.find('input[name="captcha_token"]').val(data['token']);
}

function updateCaptcha(elem){
    getCaptcha(1, function(result){ appendCaptcha(elem.parent().parent(), result['data'][0]) });
}

function getCaptcha(count, callback){
    var url = '/' + window.location.pathname.split('/')[1] + '/' + window.location.pathname.split('/')[2] + '/' + 'forms/generate_captcha/' + count;

    $.ajax({
        type: 'GET',
        url: url
    }).done(function (data) {
        callback(data);
    });
}

$(document).ready(function() {
   var forms_count = $('.form-group.captcha').length;

    if(forms_count > 0){
        getCaptcha(forms_count, function(result){
            $('.form-group.captcha').each(function(index){
                appendCaptcha($(this), result['data'][index]);
                checkIsCaptchaValid($(this).closest('form'));
            });
        });
    }
});

var CaptchaCallback = function(){
    // For enterprise sitekeys api.js fires onload before enterprise.js exposes
    // grecaptcha.render; poll until the method is available.
    if (typeof grecaptcha === 'undefined' || typeof grecaptcha.render !== 'function') {
        setTimeout(CaptchaCallback, 100);

        return;
    }
    $('.g-recaptcha').each(function(index, el) {
        grecaptcha.render(el, {'sitekey' : $(this).data('sitekey')});
        checkIsCaptchaValid($(this).closest('form'));
    });
};
;
$(document).ready(function() {
    $('.ev-popup-auto').each(function() {

        var elem = $(this);
        var elemId = $(this).prop('id');
        var delay = parseInt(elem.data('popup-auto-delay'), 10);
        delay = isNaN(delay) ? 5 : delay;
        var frequency = elem.data('popup-frequency') || 1;
        var autoPop = false;
        var cookie = new Cookies();
        var cookieName = elemId.replace(/[^a-zA-Z0-9_-]/g, '_') + '-loads';
        var cookieData = cookie.getCookie(cookieName) || frequency;
        cookieData = parseInt(cookieData, 10);
        if (cookieData >= frequency) {
            cookie.setCookie(cookieName, 1);
            autoPop = true;
        } else {
            cookieData++;
            cookie.setCookie(cookieName, cookieData);
            autoPop = false;
        }
        if (autoPop === true) {
            if (delay > 0) {
                setTimeout(function() {
                    elem.modal('show');
                }, delay * 1000);
            } else {
                elem.modal('show');
            }
        }
    });
    $('.ev-popup-simple').each(function() {
        var epsElem = $(this);
        epsElem.on('shown.bs.modal', function () {
            resizeEmbedded(epsElem);
        });
    });
    $('.ev-modal-type-video').each(function(idx) {
    	var modalContainer = $(this);
		var popupContentExp = modalContainer.find('.modal-body *:not(.content-min)');
		var popupContentMin = modalContainer.find('.modal-body .content-min');
    	modalContainer.on('hide.bs.modal', function () {
			var modalDialog = modalContainer.find('.modal-dialog');
			var modalSize = modalDialog.data('size') || 'modal-sm';
			var modelExpSize = modalDialog.data('exp-size') || 'modal-md';
			if (modalDialog.hasClass(modelExpSize)) {
				modalDialog.removeClass(modelExpSize);
			}
			modalDialog.addClass(modalSize);
			modalContainer.removeClass('expanded');
			popupContentExp.hide();
			popupContentMin.show();
			if (!popupContentMin.length) { modalContainer.find('.modal-body').hide(); }
       	});
        modalContainer.on("click", videoPopupClick);
        modalContainer.on('show.bs.modal', function() {
            var modalDialog = modalContainer.find('.modal-dialog');
            var modalSize = modalDialog.data('size') || 'modal-sm';
            var modelExpSize = modalDialog.data('exp-size') || 'modal-md';
            modalDialog.removeClass(modelExpSize).addClass(modalSize);
            modalContainer.removeClass('expanded');
            popupContentExp.hide();
            popupContentMin.show();
            if (!popupContentMin.length) { modalContainer.find('.modal-body').hide(); }
        });
        modalContainer.on('shown.bs.modal', function() {
            // Scoped via modalContainer.find() so only affects .ev-modal-type-video
            // modals — other modal types on the page are not affected.
            setVideoModalBodyMaxHeight(modalContainer);
            $('body').css('overflow', 'auto');
        });
        var resizeBodyNs = 'resize.popupbody' + (modalContainer.attr('id') || Math.random().toString(36).slice(2, 11));
        $(window).off(resizeBodyNs).on(resizeBodyNs, function() {
            if (modalContainer.hasClass('in')) {
                setVideoModalBodyMaxHeight(modalContainer);
            }
        });
		popupContentExp.hide();
		popupContentMin.show();
		if (!popupContentMin.length) { modalContainer.find('.modal-body').hide(); }
    });
    $('.ev-modal-type-video .popup-bg-video-vimeo').each(function(index) {
        var videoElem = $(this);
        var videoHeight = videoElem.data('section-height'); // || '100%';
        var sizeUnits = videoHeight ? videoHeight.match(/(\d+)(%|px)/) : null;

        if (sizeUnits && sizeUnits[1] !== 'auto') {
            //if (sizeUnits[2] == '%') sizeUnits[2] = 'vh';
            var size = sizeUnits[1]+sizeUnits[2];
            videoElem.css('padding-top', size);
        }
    });
    $('.ev-modal-type-video .popup-bg-video-youtube').each(function() {
        var videoElem = $(this);
        var videoHeight = videoElem.data('section-height'); // || '100%';
        var sizeUnits = videoHeight ? videoHeight.match(/(\d+)(%|px)/) : null;

        if (sizeUnits && sizeUnits[1] !== 'auto') {
            //if (sizeUnits[2] == '%') sizeUnits[2] = 'vh';
            var size = sizeUnits[1]+sizeUnits[2];
            videoElem.css('padding-top', size);
        }
        var parentPopup = videoElem.parents('.ev-popup-simple');
        youtubeTubular(videoElem);
        parentPopup.on('shown.bs.modal', function () {
            // Re-run sizing only — do not re-init tubular as it creates a new
            // player each time without destroying the previous one.
            popupResize(videoElem);
        });
    });
});

var VIDEO_MODAL_BODY_RATIO = 0.5; // max fraction of modal height the body may occupy

function setVideoModalBodyMaxHeight(container) {
    var contentHeight = container.find('.modal-content').height();
    if (contentHeight) {
        container.find('.modal-body').css('max-height', Math.round(contentHeight * VIDEO_MODAL_BODY_RATIO) + 'px');
    }
}

function setVimeoParam(url, key, value) {
    var re = new RegExp('([?&])' + key + '=[^&]*');
    if (re.test(url)) {
        return url.replace(re, '$1' + key + '=' + value);
    }
    return url + (url.indexOf('?') !== -1 ? '&' : '?') + key + '=' + value;
}

function videoPopupClick(e) {
    if ($(e.target).closest('[data-dismiss]').length) return;
    var popup = $(this);
    var modalDialog = popup.find('.modal-dialog');
    var modalSize = modalDialog.data('size') || 'modal-sm';
    var modelExpSize = modalDialog.data('exp-size') || 'modal-md';
    if (modalDialog.hasClass(modalSize)) {
        modalDialog.removeClass(modalSize);
        modalDialog.addClass(modelExpSize);
    } else if (modalDialog.hasClass(modelExpSize)) {
        modalDialog.removeClass(modelExpSize);
        modalDialog.addClass(modalSize);
    }
    var popupContentExp = popup.find('.modal-body *:not(.content-min)');
    var popupContentMin = popup.find('.modal-body .content-min');
    if (popup.find('.popup-bg-video-vimeo').length) {
        var videoIframe = popup.find('.vimeo-wrapper iframe');
        var videoIframeSrc = videoIframe.attr('src');
        if (popup.hasClass('expanded')) {
        	popup.removeClass('expanded');
            videoIframe.attr('src', setVimeoParam(videoIframeSrc, 'muted', '1'));
            popupContentMin.show();
            popupContentExp.hide();
            if (!popupContentMin.length) { popup.find('.modal-body').hide(); }
        } else {
        	popup.addClass('expanded');
            popup.find('.modal-body').show();
            videoIframe.attr('src', setVimeoParam(videoIframeSrc, 'muted', '0'));
            popupContentMin.hide();
            popupContentExp.show();
        }
    } else if (popup.find('.popup-bg-video-youtube').length) {
        var video = popup.find('.popup-bg-video-youtube');
        var ytPlayer = video.data('ytPlayer');
        if (popup.hasClass('expanded')) {
        	popup.removeClass('expanded');
            popupContentMin.show();
            popupContentExp.hide();
            if (!popupContentMin.length) { popup.find('.modal-body').hide(); }
            if (ytPlayer) { ytPlayer.mute(); }
        } else {
        	popup.addClass('expanded');
            popup.find('.modal-body').show();
            popupContentMin.hide();
            popupContentExp.show();
            if (ytPlayer) { ytPlayer.seekTo(0, true); ytPlayer.unMute(); }
        }
        popupResize(video);
        resizeEmbedded(popup);
    }
    // Recalculate modal-body max-height after resize — setTimeout(0) lets the
    // browser reflow following the size class change before we measure.
    setTimeout(function() { setVideoModalBodyMaxHeight(popup); }, 0);
}

function youtubeTubular(elem) {
    var sectionElem = elem;
    var sectionHeight = (typeof sectionElem.data('section-height') !== 'undefined' && sectionElem.data('section-height') !== '') ? sectionElem.data('section-height') : '500px';
    var youtubeCode = sectionElem.data('youtube-code');
    var youtubeImgAlt = (typeof sectionElem.data('img-alt') !== 'undefined') ? sectionElem.data('img-alt') : false;

    var sizeUnits = sectionHeight.match(/(\d+)(%|px)/);
    //var color = sectionElem.css('background-color');
    var wrapper = sectionElem.parents('.modal-content');

    //$(wrapper).css('background-color', color);

    if (sizeUnits) {
        sectionElem.data('setHeight', sizeUnits[1]);
        sectionElem.data('units', sizeUnits[2]);
        popupResize(sectionElem);

        var resizeNs = 'resize.ytpopup' + (sectionElem.attr('id') || Math.random().toString(36).slice(2, 11));
        $(window).off(resizeNs).on(resizeNs, function() {
            popupResize(sectionElem);
        });
    }

    if (youtubeCode){
        $(wrapper).tubular({videoId: youtubeCode, start: 0, repeat: true});
        //sectionElem.tubular({videoId: youtubeCode, start: 0, repeat: true});
        // NOTE: tubular.js writes every new player to window.player, a shared
        // global. With multiple YouTube popups on one page the capture below
        // will bind whichever player was initialised last to all elements.
        // Limit to one YouTube video popup per page until tubular is replaced.
        var captureAttempts = 0;
        var captureInterval = setInterval(function() {
            if (window.player) {
                sectionElem.data('ytPlayer', window.player);
                clearInterval(captureInterval);
            } else if (++captureAttempts > 100) {
                clearInterval(captureInterval);
            }
        }, 50);
    }
}

function resizeEmbedded(elemEpParent, retryCount) {
    retryCount = retryCount || 0;
    setTimeout(function() {
        var elemEp = elemEpParent.find('iframe');
        if (elemEp.length && elemEpParent.hasClass('in')) {
            var epHeight, epBodyHeight;
            //if (elemEpParent.find('.popup-bg-video-youtube').length) {
            //    epHeight = elemEpParent.height();
            //} else {
                epHeight = elemEp.height();
            //}
            epBodyHeight = elemEp.contents().find("body").height();
            if (epHeight != epBodyHeight) {
                elemEp.height(epBodyHeight);
            }
            if (epBodyHeight === 0 && retryCount < 20) {
                resizeEmbedded(elemEpParent, retryCount + 1);
            }
            elemEp.off('load').on('load', function(){
                elemEp.height(0);
                epHeight = epBodyHeight = 0;
                resizeEmbedded(elemEpParent, 0);
            });
        }
    }, 500);
}
function popupResize(section) {
    if (section.data('units') && section.data('units') === '%'){
        //sectionHeight = Math.round(parseInt(section.data('setHeight'))/100 * window.innerHeight);
        //section.css('height', sectionHeight);
        section.css('padding-top', section.data('setHeight') + section.data('units'));
    }
    else if (section.data('units') && section.data('units') === 'px'){
        section.css('height', section.data('setHeight'));
    }
    var sectionHeight = section.innerHeight();
    section.siblings('iframe').css('height', sectionHeight);
}
;
/**
 * Create video previews for VideoLink content types
 */
var videoLinkPreview = (function (element, idx){
    var self = this;
    self.elem = element;
    self.inputField = self.elem.find('input');
    self.videoUrl = self.inputField.val();
    self.videoCont = self.elem.find('.embed-container');

    self.idx = idx;
    self.player = self.elem.find('.video-player');

    var urlMap = {
        'https://www.youtube.com/embed/{0}': /([a-z\:\/]*\/\/)(?:www\.)?(?:youtube(?:-nocookie)?\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)|shorts?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        'https://player.vimeo.com/video/{0}': /(https?:\/\/)?(www\.)?(player\.)?vimeo\.com\/([a-z]*\/)*([0-9]{6,11})\/?(.*)/,
        'https://www.tiktok.com/embed/v2/{0}': /(https?:\/\/?www\.tiktok\.com\/(@.*\/video\/([0-9]+)))/,
        // Instagram /p/, /reel/, /reels/, /tv/ all embed via the /p/SHORTCODE/embed endpoint.
        // URLs may include an account name segment before the type: /username/reel/SHORTCODE.
        'https://www.instagram.com/p/{0}/embed': /(?:https?:\/\/)?(?:www\.)?instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(?:p|reels?|tv)\/([A-Za-z0-9_-]+)/,
    };
    self.getPlayerUrl = function(){
        var url = null;
        self.videoUrl = self.inputField.val();
        // Use Array.prototype.some so `return true` actually short-circuits on the first
        // matching provider — `forEach` would silently keep iterating and the last match
        // would win if any two regexes happened to overlap.
        Object.keys(urlMap).some(function(playerKey){
            var match = self.videoUrl.match(urlMap[playerKey]);
            if (!match){
                return false;
            }
            var isVimeo = playerKey.indexOf('vimeo') !== -1;
            if (isVimeo){
                // Vimeo URLs may carry a sharing hash (e.g. https://vimeo.com/738315665/e8e37fa58c).
                // Strip any query string or trailing slash from the param before appending it as ?h=.
                var videoId = match[match.length - 2];
                var param = match[match.length - 1];

                if (param && param.includes('/')) {
                    param = param.split('/')[0];
                }
                if (param && param.includes('?')) {
                    param = param.split('?')[0];
                }

                if (param && /^[a-zA-Z0-9]+$/.test(param)) {
                    url = playerKey.replace(/\{0\}/g, videoId) + '?h=' + param;
                } else {
                    url = playerKey.replace(/\{0\}/g, videoId);
                }
            }
            else {
                var templateVar = match[match.length - 1];
                url = playerKey.replace(/\{0\}/g, templateVar);
            }
            return true;
        });
        return url;
    }
    // show the player or hide if no url
    self.setPlayer = function(){
        var playerUrl = self.getPlayerUrl();
        if (playerUrl){
            if (playerUrl.indexOf('instagram') !== -1) {
                // Instagram Reels are 9:16; at 400 px wide the video is ~711 px, plus header
                // (~56 px) and footer (~88 px) = ~855 px minimum.  240 % of 400 px = 960 px.
                self.videoCont.css({"padding-bottom": "240%", "max-width": "400px"});
            } else if (playerUrl.indexOf('tiktok') !== -1) {
                self.videoCont.css({"padding-bottom": "100%", "max-width": ""});
            } else {
                self.videoCont.css({"padding-bottom": "56.25%", "max-width": ""});
            }
            self.player.attr('src', playerUrl);
            if (self.videoCont.css("display") === 'none'){
                self.videoCont.slideDown(500);
            }
        }
        else {
            self.videoUrl = null;
            self.videoCont.slideUp(500);
        }
    };
    // update player when url changes
    self.inputField.on('change', function(){
       self.setPlayer();
    });
    // initialise player
    self.setPlayer();

});
var videoLinks = {};
// build videoLink objects to manage the players
var buildVideoLinks = function(){
    $('.e-video-link').each(function(){
        var videoLinkCont = $(this);
        var existingId = videoLinkCont.attr('id');
        // only init new items (handle adding to basket)
        if (!videoLinks[existingId]){
            var r = (Math.random() + 1).toString(36).substring(4);
            var idx = "video-link-" + r;
            videoLinkCont.attr('id', idx);
            videoLinks[idx] = new videoLinkPreview(videoLinkCont, idx);
        }
    });
};
// Register the `videoUrl` validator at script-evaluation time (not inside $(document).ready)
// so the method is on jQuery.validator.methods before any other ready handler runs form
// validation. Putting it inside ready() raced with evessio.min.js's ready handler, which
// validates product fields on page load — if our handler hadn't run yet, jQuery.validator
// failed with `Cannot read properties of undefined (reading 'call')` on the videoUrl rule.
if (typeof jQuery !== 'undefined' && jQuery.validator){
    jQuery.validator.addMethod("videoUrl", function(value, element) {
        if(value === ""){
            return true;
        }
        return /(^(http|https):\/\/)(?:www\.)?(?:youtube(?:-nocookie)?\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)|shorts?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/.test(value) ||
            /(^(http|https):\/\/)(?:www\.)?vimeo\.com\/(?:channels\/[A-Za-z0-9]+\/)?([A-Za-z0-9]+)/.test(value) ||
            /(https?:\/\/?www\.tiktok.com\/(@.*\/video\/[0-9]+))/.test(value) ||
            /(^(http|https):\/\/)(?:www\.)?instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(?:p|reels?|tv)\/([A-Za-z0-9_-]+)/.test(value);
    }, "Invalid video link. <br>The URL should conform to the sharing URL format provided by Youtube, Vimeo, TikTok or Instagram e.g.<br>https://www.youtube.com/watch?v=E9wWBjnaEck<br>https://youtu.be/E9wWBjnaEck<br>https://vimeo.com/20438354<br>https://www.tiktok.com/@user/video/123456789<br>https://www.instagram.com/p/DDAJNcOMNfE");
}

$(document).ready(function() {
    $(".modal").on("hidden.bs.modal", function () {
      $(this).find("iframe").each(function(index, elem){
        var video = $(elem).attr("src");
        $(elem).attr("src","");
        $(elem).attr("src",video);
      });
    });
    // build on page load
    buildVideoLinks();
});

$(document).on("afterProductAdd", function( event, newProductUUID, response ) {
    // build when we add a product
    buildVideoLinks();
});
// Swap the examples expander chevron (right when collapsed, down when expanded). Bootstrap 4
// collapse handles the show/hide; these delegated handlers only toggle the icon.
$(document).on('show.bs.collapse', '.vid-provs-eg', function () {
    $('[data-target="#' + this.id + '"] i').removeClass('fa-chevron-circle-right').addClass('fa-chevron-circle-down');
});
$(document).on('hide.bs.collapse', '.vid-provs-eg', function () {
    $('[data-target="#' + this.id + '"] i').removeClass('fa-chevron-circle-down').addClass('fa-chevron-circle-right');
});;
// Map Moment.js tokens -> Bootstrap Datepicker tokens (not jQuery UI)
// Default in case moment is missing or locales not loaded
let dpFormat = 'dd/mm/yyyy';
function momentToBootstrapFormat(momentFormat) {
  if (!momentFormat || typeof momentFormat !== 'string') return dpFormat;

  // Order matters: replace longer tokens first to avoid partial collisions.
  return momentFormat
    // Year
    .replace(/YYYY/g, 'yyyy')
    .replace(/YY/g, 'yy')
    // Month names (textual)
    .replace(/MMMM/g, 'MM')   // Full month name (e.g., January)
    .replace(/MMM/g, 'M')     // Short month name (e.g., Jan)
    // Month numbers
    .replace(/MM/g, 'mm')     // 2-digit month
    .replace(/M/g, 'm')       // 1-2 digit month
    // Day of month
    .replace(/DD/g, 'dd')     // 2-digit day
    .replace(/D/g, 'd');      // 1-2 digit day
}

// Normalize browser locale to something bootstrap-datepicker likely has.
// e.g. "en-US" -> try "en-GB" if you want UK format, otherwise fall back to "en".
function normalizeDatepickerLocale(browserLocale) {
  if (!browserLocale) return 'en';
  const lc = browserLocale.toLowerCase();   // e.g., "en-gb", "fr-fr"
  // Try exact match first (if you included that i18n file)
  // Otherwise fall back to the base language (e.g., "fr", "de")
  const base = lc.split('-')[0];
  // If you included only base packs like 'fr', 'de', etc., return base:
  return base || 'en';
}

function detectUserLocale() {
  return navigator.language || (navigator.languages && navigator.languages[0]) || 'en';
}

function initDatePickersOLD() {
  if (!$.isFunction($.fn.datepicker)) return; // bootstrap-datepicker present?

  const userLocale = detectUserLocale();      // e.g., "en-GB" / "en-US" / "fr-FR"
  const dpLocale = normalizeDatepickerLocale(userLocale);

  
  // If Moment is available, use its localized short date format (L) and convert it.
  if (window.moment) {
    try {
      // Set moment locale (requires moment-with-locales or dynamic locale load)
      moment.locale(userLocale);

      const localeData = moment.localeData && moment.localeData();
      const momentFormat = localeData && localeData.longDateFormat && localeData.longDateFormat('L');

      if (momentFormat) {
        dpFormat = momentToBootstrapFormat(momentFormat);
      }
    } catch (e) {
      // Silently fall back if anything goes wrong
      dpFormat = 'dd/mm/yyyy';
    }
  }

  // Optional: set placeholders so users see the expected format
  $('.datepicker').attr('placeholder', dpFormat);

  // Initialize all datepickers
  $('.datepicker')
    .datepicker({
      // Bootstrap Datepicker options:
      format: dpFormat,          // derived from moment locale
      language: dpLocale,        // requires corresponding i18n file to be included
      orientation: 'bottom auto',
      autoclose: true,
      // todayBtn: 'linked',     // optional nice touches
      // clearBtn: true,
      // todayHighlight: true,
    })
    .on('changeDate change', function () {
      // If using jQuery Validate, revalidate this field on change
      const $input = $(this);
      if (typeof $input.valid === 'function') {
        $input.valid();
      }
    });
}
function formatPrettyDate(value) {
  if (!value) return '';

  const s = String(value).trim();

  // ---- helpers ----
  const isValidYMD = (y, m, d) => {
    if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return false;
    if (y < 1000 || y > 9999) return false;
    if (m < 1 || m > 12) return false;
    if (d < 1 || d > 31) return false;

    // Construct and verify (catches 31 Feb, etc.)
    const dt = new Date(y, m - 1, d);
    return (
      !Number.isNaN(dt.getTime()) &&
      dt.getFullYear() === y &&
      dt.getMonth() === m - 1 &&
      dt.getDate() === d
    );
  };

  const toPretty = (y, m, d) => {
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('en-GB', {
      weekday: 'short',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  // ---- 1) yyyy-mm-dd (or yyyy/mm/dd) ----
  {
    const m = s.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/);
    if (m) {
      const yyyy = parseInt(m[1], 10);
      const mm = parseInt(m[2], 10);
      const dd = parseInt(m[3], 10);
      if (isValidYMD(yyyy, mm, dd)) return toPretty(yyyy, mm, dd);
      return value;
    }
  }

  // ---- 2) dd/mm/yyyy OR mm/dd/yyyy ----
  {
    const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) {
      const a = parseInt(m[1], 10); // could be dd or mm
      const b = parseInt(m[2], 10); // could be mm or dd
      const yyyy = parseInt(m[3], 10);

      // If first part can't be a month, it's definitely dd/mm/yyyy
      if (a > 12) {
        const dd = a, mm = b;
        if (isValidYMD(yyyy, mm, dd)) return toPretty(yyyy, mm, dd);
        return value;
      }

      // If second part can't be a month, it's definitely mm/dd/yyyy
      if (b > 12) {
        const mm = a, dd = b;
        if (isValidYMD(yyyy, mm, dd)) return toPretty(yyyy, mm, dd);
        return value;
      }

      // Ambiguous (both <= 12): try mm/dd/yyyy first, fall back to dd/mm/yyyy
      const mmFirst = { mm: a, dd: b };
      if (isValidYMD(yyyy, mmFirst.mm, mmFirst.dd)) {
        return toPretty(yyyy, mmFirst.mm, mmFirst.dd);
      }

      const ddFirst = { dd: a, mm: b };
      if (isValidYMD(yyyy, ddFirst.mm, ddFirst.dd)) {
        return toPretty(yyyy, ddFirst.mm, ddFirst.dd);
      }

      return value;
    }
  }

  return value;
}

function syncPrettyDate($input) {
  const pretty = formatPrettyDate($input.val());

  // Reuse or create the display node
  let $display = $input.data('prettyDateEl');
  if (!$display) {
    const $group = $input.closest('.input-group');
    $display = $('<div class="text-muted pretty-date" style="margin-left: 7px; font-size: 10px;"></div>')
      .insertAfter($group);

    $input.data('prettyDateEl', $display);
  }

  if (!$input.val()) {
    $display.text('');
    return;
  }

  $display.text('└ ' + pretty);
}

function initDatePickers() {
  if ($.isFunction($.fn.datepicker)) {
    $(".datepicker")
      .attr("readonly", true)
      .on("paste drop keydown", function (e) {
        e.preventDefault();
      })
      .datepicker({ 
          orientation: "bottom auto", 
          autoclose: true,
          format: "yyyy-mm-dd"
      })
      .on("changeDate change", function () {
        $(this).valid();
        syncPrettyDate($(this));
      });

    // Click-to-clear on the addon
    $(document).on('click', '.input-group-addon', function () {
      const $group = $(this).closest('.input-group');
      const $input = $group.find('input.datepicker').first();

      $input.val('').trigger('change');
      syncPrettyDate($input);
    });

    // Handle pre-filled values on load
    $(".datepicker").each(function () {
      syncPrettyDate($(this));
    });
  }
}

$(document).ready(function () {
  // v2 update
  initDatePickers();
});;
$(document).ready(function() {

    // Slider mode — Owl Carousel
    $('.photo-gallery-slider .owl-carousel').each(function () {
        var $owl        = $(this);
        var autoplay    = String($owl.data('autoplay')).toLowerCase() !== 'false';
        var items       = parseInt($owl.data('slides-to-show')) || 1;
        var speed       = (parseInt($owl.data('slider-speed')) || 8) * 1000;
        var showNav     = String($owl.data('show-nav')).toLowerCase() !== 'false';
        var gutter       = parseInt($owl.data('gutter')) || 0;
        var sliderHeight  = $owl.data('slider-height');
        var slideCount    = $owl.find('.gallery-slide').length;

        $owl.owlCarousel({
            loop:            slideCount > items,
            items:           items,
            autoplay:        autoplay,
            autoplayTimeout: speed,
            nav:             showNav,
            dots:            true,
            navText:         ['<i class="fa fa-chevron-left"></i>', '<i class="fa fa-chevron-right"></i>'],
            responsive: {
                0:    { items: Math.min(1, items) },
                400:  { items: Math.min(2, items) },
                768:  { items: Math.min(3, items) },
                992:  { items: Math.min(5, items) },
                1200: { items: Math.min(6, items) }
            }
        });

        if (gutter > 0) {
            var halfGutter = Math.floor(gutter / 2);
            $owl.find('.gallery-slide').css('padding', '0 ' + halfGutter + 'px');
            $owl.closest('.photo-gallery-slider').css('margin', '0 -' + halfGutter + 'px');
        }

        if (sliderHeight) {
            $owl.find('.owl-stage-outer').css('height', sliderHeight);
        }
    });


    $('.gallery-grid').each(function(index) {

        var $grid = $(this);
        var gutter = $grid.data('gutter') || 0;
            
        
        if (gutter > 0){
            $grid.find('.grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }
        $grid.imagesLoaded( function() {
            $grid.masonry({
                itemSelector: '.gallery-grid .grid-item',
                percentPosition: true,
                columnWidth: '.gallery-grid .grid-sizer'
            });
        });
    });
    
    $('.isotope-grid').each(function(index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry
        
        if (gutter > 0){
            $iGrid.find('.grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }

        $iGrid.imagesLoaded( function() {
            $iGrid.isotope ({
                layoutMode: layoutMode,
                itemSelector: '.isotope-grid .grid-item',
                percentPosition: true,
                masonry: {
                  columnWidth: '.isotope-grid .grid-sizer'
                }
            });
        });
    });
});  
;
$(document).ready(function() {
    // SlickJS slider
    $('.slider-images').each(function(index) {
        var sliderElem = $(this),
            sliderHeight = sliderElem.data('slider-height'),
            imageContainer;
        var showSlides = sliderElem.data('slides-to-show') || 1;
        var variableWidth = sliderElem.data('variable-width') || false;
        var setSpeed = parseInt(sliderElem.data('slider-speed'));
        var autoplaySpeed = setSpeed ? setSpeed*1000 : 8000;
        var centerMode = sliderElem.data('center-mode') || (showSlides > 1) || false;
        var showNav = sliderElem.data('show-nav') || true;
        sliderElem.not('.slick-initialized').slick({
            slidesToShow: showSlides,
            autoplay: sliderElem.data('autoplay'),
            autoplaySpeed: autoplaySpeed,
            centerMode: centerMode,
            variableWidth: variableWidth,
            arrows: showNav,
            nextArrow: '<button type="button" class="slick-next"></button>',
            prevArrow: '<button type="button" class="slick-prev"></button>'
        });

        if(sliderHeight) {
            var sizeUnits = sliderHeight.match(/(\d+)(%|px)/);
            if (sizeUnits) {
                sliderElem.data('setHeight', sizeUnits[1]);
                sliderElem.data('units', sizeUnits[2]);
                sliderResize(sliderElem);
                
                $(window).resize(function() {
                    sliderResize(sliderElem);
                });
            }
            imageContainer = sliderElem.find('.slick-track');
            imageContainer.css('height', sliderHeight);
        }
    });
    
    // Owl carousel
    function initOwl() {
        $('.owl-carousel').each(function(index) {
            //console.log($(this).parent().attr("id"));
            var sliderElem = $(this),
                sliderHeight = sliderElem.data('slider-height'),
                imageContainer;
            var autoheight = sliderElem.data('slider-autoheight') || false;
            var showSlides = sliderElem.data('slides-to-show') || 1;
            var slideCount = sliderElem.children().length;
            var showNav = (sliderElem.data('show-nav') && slideCount > 1) || false;
            var showNavTextLeft = sliderElem.data('show-nav-text-left') || "<i class='fa fa-chevron-left fa-3'></i>";
            var showNavTextRight = sliderElem.data('show-nav-text-right') || "<i class='fa fa-chevron-right fa-3'></i>";
            var showNavText = [ showNavTextLeft, showNavTextRight ];
            var showDotsVal = sliderElem.data('show-dots');
            var haveDotsConfig = typeof(showDotsVal) != "undefined";
            var showDots =  haveDotsConfig ? showDotsVal : showNav;
            var variableWidth = sliderElem.data('variable-width') || false;
            var setSpeed = parseInt(sliderElem.data('slider-speed'));
            var autoPlay = (typeof sliderElem.data('autoplay') !== 'undefined') ? sliderElem.data('autoplay') : true;
            if ( slideCount <= 1 ){ autoPlay = false; }
            var autoplaySpeed = setSpeed ? setSpeed*1000 : 8000;
            var centerMode = sliderElem.data('center-mode') || false;
            var isResponsive = true; //(showSlides > 1);
            var responsiveSettings = false;
            var responsiveConfig = sliderElem.data('responsive-config') || false;
    
            if (isResponsive){
                responsiveSettings = {
                    0:{
                        items: 1,
                    },
                    480:{
                        items: (showSlides > 3) ? 3 : showSlides,
                    },
                    768:{
                        items: showSlides,
                    }
                };
            }
            // optionally use config from data attribute (must be JSON)
            if (responsiveConfig){
                responsiveSettings = responsiveConfig;
            }
            
            var owlOptions = {
                items: showSlides,
                center: centerMode,
                autoHeight: autoheight,
                autoplay: autoPlay,
                autoplayTimeout: autoplaySpeed,
                loop: slideCount > 1,
                stagePadding: 0,
                dots: showDots,
                nav: showNav,
                navText: showNavText,
                responsive: responsiveSettings
            };
            
            //console.log("call owlCarousel");
            var owl = sliderElem.owlCarousel(owlOptions);
            //console.log(owl);
            
            if(sliderHeight) {
                var sizeUnits = sliderHeight.match(/(\d+)(%|px)/);
                if (sizeUnits) {
                    sliderElem.data('setHeight', parseInt(sizeUnits[1]));
                    sliderElem.data('units', sizeUnits[2]);
                    owlResize(sliderElem);
                    
                    $(window).resize(function() {
                        owlResize(sliderElem);
    
                    });
                }
            }
        });
    }
    initOwl();
    /*
    $('body').on("simplePopUpModalOpen", { }, function( event, active ) {
        console.log('ACTIVATE OWL');
        setTimeout(function(){
            console.log ("initOwl");
            initOwl();
        }, 600);
    });
    */
});




/*
var delay = (function(){
  var timer = 0;
  return function(callback, ms){
    clearTimeout (timer);
    timer = setTimeout(callback, ms);
  };
})();
*/
function sliderResize(slider) {
    if (slider.data('units') && slider.data('units') === '%'){
        var sliderHeight = Math.round(parseInt(slider.data('setHeight'))/100 * window.innerHeight);
        slider.parent().css('height', sliderHeight);
        slider.find('.slick-slide').css('height', sliderHeight);
    }
}
function owlResize(slider) {
    if (slider.data('units') && slider.data('units') === '%'){
        var type = slider.data('slider-type') || 'imgaes';
        // for images set % as % of parent if sponsors otherwise % of window
        var sliderHeight = (type === 'sponsors') ? slider.data('setHeight') +'%' : Math.round((slider.data('setHeight')/100) * window.innerHeight);
        slider.css('height', sliderHeight);
    }
    else if ( (slider.data('units') && slider.data('units') === 'px') ){
        slider.css('height', slider.data('setHeight') );
        //slider.find(".owl-item").css('width', slider.parent().width() );
        //slider.css('width', slider.parent().width() );
    }
}
;
/*
    Selection handler for lists of different product types

    selection Panel can be overridden per event by setting: eventSelectionPanel
*/

var productListManager = (function (elem, idx) {
    var self = this;
    self.selectedItems = {};
    self.submitUrl = '../private/basket';
    self.isotopeGrid = $('.isotope-products-grid');

    self.listStyle = self.isotopeGrid.data('listStyle');

    var useEventPanel = (typeof eventSelectionPanel !== 'undefined') ? eventSelectionPanel : null;

    self.selectionPanel = useEventPanel || $('<div id="product-selection-floating">' +
        '<div id="selection-clear"><a href="javascript:void(0);" id="clear-all-link"><i class="fa fa-times" aria-hidden="true"></i> clear all</a></div>' +
        '<div id="selection-info"><span class="selected-items-count">0</span> </span><span id="trigger-text">item(s) selected</div>' +
        '<button id="submit-multiple-products" class="btn btn-lg btn-primary">PROCESS <i class="fa fa-angle-double-right"></i></button>' +
        '</div>');

    $('body').append(self.selectionPanel);

    // toggle a group of products
    $(".toggle-accordion").on("click", function () {
        var accordionId = $(this).attr("accordion-id");
        var numPanelOpen = $(accordionId + ' .collapse.in').length;

        $(this).toggleClass("active");

        if (numPanelOpen === 0) {
            self.openAllPanels(accordionId);
        } else {
            self.closeAllPanels(accordionId);
        }
        // toggle headings
        $(accordionId).find('.panel-heading').each(function () {
            $(this).toggleClass('isopen');
        });

    });

    self.openAllPanels = function (aId) {
        $(aId + ' .panel-collapse:not(".in")').collapse('show');
    };
    self.closeAllPanels = function (aId) {
        $(aId + ' .panel-collapse.in').collapse('hide');
    };

    if (self.isotopeGrid.length) {
        var iPanel = $('.panel');

        iPanel.on('show.bs.collapse', function (e) {
            $(this).css("z-index", 12);
        });
        iPanel.on('shown.bs.collapse', function (e) {
            self.isotopeGrid.isotope('layout');
        });
        iPanel.on('hidden.bs.collapse', function (e) {
            self.isotopeGrid.isotope('layout');
            $(this).css("z-index", 1);
        });
    }

    $(".toggle-psl-criteria").click(function (e) {
        var $toggleButton = $(this);
        //getting the sibling element with content
        var $content = $toggleButton.siblings(".cat-criteria-content").eq(0);
        //open up the content needed - toggle the slide- if visible, slide up, if not slidedown.
        $content.slideToggle(300, function () {
            $toggleButton.text(function () {
                var msg = $(this).text();
                //change text based on condition
                return $content.is(":visible") ? msg.replace("View", "Hide") : msg.replace("Hide", "View"); //Hide criteria" : "View criteria";
            });
            $content.clearQueue();
            self.isotopeGrid.isotope('layout');
        });
    });
    

    // toggle a given checkbox and store or remove the product
    self.toggleNode = function (checkBox, setState) {
        var buttonBehaviour = checkBox.data('buttonBehaviour');

        if (setState) {
            var checkThis = setState === 'check';
            checkBox.prop("checked", checkThis);
        }
        var checkBoxContainer = checkBox.parent();
        var panelHeading = checkBox.closest('.panel-heading');

        var isChecked = checkBox.is(':checked');
        checkBoxContainer.toggleClass('selected', isChecked);
        panelHeading.toggleClass('selected', isChecked);

        var productCode = checkBox.val();
        self.processItem(productCode, isChecked, buttonBehaviour);
    };

    // clear all selected items
    self.clearAllSelected = function () {
        $('.product-item-selector').each(function (pIdx) {
            if ($(this).prop("checked")) {
                self.toggleNode($(this), 'uncheck');
            }
        });
    };

    // count the number of checked items
    self.processPreCheckedItems = function () {
        var checked = 0;
        $('.product-item-selector').each(function (pIdx) {
            var nodeCheck = $(this);
            if (nodeCheck.prop("checked")) {
                checked++;
                self.toggleNode(nodeCheck, 'check');
            }
        });
        return checked;
    };

    // toggle availability of individual product buttons if there is a multi-select
    self.toggleBookButtons = function () {
        var disable = self.numberSelected();
        $('.multi-select-button').each(function () {
            $(this).prop('disabled', disable);
        });
        $('.multi-select-message').each(function () {
            if (disable) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    };

    // return the current number of selected items
    self.numberSelected = function () {
        return Object.keys(self.selectedItems).length || 0;
    };

    // set the cound in the flyout panel
    self.setCounter = function (value) {
        self.selectionPanel.find('.selected-items-count').each(function () {
            $(this).text(value);
        });
    };

    // add or remove from multi-select
    self.processItem = function (productCode, add, buttonBehaviour) {
        if (add) {
            if (!self.selectedItems[productCode]) {
                self.selectedItems[productCode] = 0;
            }
            self.selectedItems[productCode]++;
        } else {
            self.selectedItems[productCode]--;
            if (!self.selectedItems[productCode]) {
                delete self.selectedItems[productCode];
            }
        }

        // handle the flyout panel
        // hide if nothing is selected
        if (!self.numberSelected()) {
            self.selectionPanel.switchClass("slide-in", "slide-out", 0);
        } else if (self.numberSelected() === 1) {
            self.selectionPanel.switchClass("slide-out", "slide-in", 0);
        }
        // disable individual buttons based on config
        if (buttonBehaviour === 'disable') {
            self.toggleBookButtons();
            if (self.isotopeGrid.length) {
                self.isotopeGrid.find('.grid-item').responsiveEqualHeightGrid();
            }
        }
        self.setCounter(self.numberSelected());
    };

    // process selection - submit to basket
    self.submitSelectedItems = function (selectedObj) {
        var productsParams = [];
        _.forEach(_.keys(selectedObj), function (uuid) {
            var itemCount = parseInt(selectedObj[uuid]) || 1;
            console.log(itemCount, _.range(itemCount));
            _.forEach(_.range(itemCount), function () {
                productsParams.push('node_uuid=' + uuid);
            });
        });

        var url = self.submitUrl + '?' + productsParams.join('&');
        location.href = url;
    };

    // build all product nodes on load
    $('.product-item-selector').each(function (pIdx) {
        $(this).on('click', function (e) {
            self.toggleNode($(this));
            e.stopPropagation();
        });
        if ($(this).prop("checked")) {
            var productCode = $(this).val();
            self.processItem(productCode, true);
        }
    });

    // handlet for clicking panel open/close anchor
    $('.panel-heading-anchor').each(function (pIdx) {
        $(this).on('click', function (e) {
            var panelHeading = $(this).closest('.panel-heading');
            panelHeading.toggleClass('isopen');
        });
    });

    // handle expand / collape criteria
    self.isotopeGrid.find('button.toggle-criteria').each(function (pIdx) {
        $(this).on('click', function (e) {
            if (self.listStyle === 'grid') {
                setTimeout(function () {
                    self.isotopeGrid.find('.grid-item').responsiveEqualHeightGrid();
                }, 300);
            } else if (self.listStyle === 'masonry') {
                self.isotopeGrid.isotope('layout');
            }

        });
    });


    // clear all selected handler
    self.selectionPanel.find('#clear-all-link').on('click', self.clearAllSelected);

    // submit selected handler
    self.selectionPanel.find('#submit-multiple-products').on('click', function () {
        self.submitSelectedItems(self.selectedItems);
    });

    // process a single product
    $('.process-single-product').on('click', function () {
        var selection = {};
        var prodId = $(this).data('productId');
        selection[prodId] = parseInt($('#quantity-' + prodId).val()) || 1;
        self.submitSelectedItems(selection);
    });

    // check for selected on load
    // handles 'back button' click to return to page with PSL
    setTimeout(function () {
        self.processPreCheckedItems();
    }, 500);


});


$(document).ready(function () {

    if ($('.ev-products-list').length) {
        var productLists = new productListManager();
    }

    $('.isotope-products-grid').each(function (index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry
        var listStyle = $iGrid.data('listStyle') || 'masonry'; // default to masonry

        if (gutter > 0) {
            $('.isotope-products-grid .grid-item').css('border', 'solid ' + gutter + 'px rgba(255,255,255,0)');
        }

        // make title bars same height
        $iGrid.find('.panel-heading.accordion-panel-heading').responsiveEqualHeightGrid();

        // same height tiles, no expand/collapse
        if (listStyle === 'grid') {
            $iGrid.find('.grid-item').responsiveEqualHeightGrid();
        }
        // masonry tiles with varying heights and expand/collapse
        else {
            $iGrid.isotope({
                layoutMode: layoutMode,
                itemSelector: '.isotope-products-grid .grid-item',
                percentPosition: true,
                masonry: {
                    columnWidth: '.isotope-products-grid .grid-sizer'
                },
                fitColumns: {
                    columnWidth: '.isotope-products-grid .grid-sizer'
                }
            });
            $iGrid.imagesLoaded().progress(function () {
                $iGrid.isotope('layout');
            });
        }

    });
});
;
$(document).ready(function () {

    $('.isotope-key-dates-grid').each(function(index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry
        var listStyle = $iGrid.data('listStyle') || 'masonry'; // default to masonry

        if (gutter > 0){
            $('.isotope-key-dates-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }

        // same height tiles, no expand/collapse
        if (listStyle === 'grid'){
            //$iGrid.find('.grid-item').responsiveEqualHeightGrid();
            $iGrid.find('.ev-keydate-complex-inner, .grid-item-wrapper').responsiveEqualHeightGrid();
        }
        // masonry tiles with varying heights and expand/collapse
        else {
            $iGrid.isotope ({
                layoutMode: layoutMode,
                itemSelector: '.isotope-key-dates-grid .grid-item',
                percentPosition: true,
                masonry: {
                    columnWidth: '.isotope-key-dates-grid .grid-sizer'
                },
                fitColumns: {
                    columnWidth: '.isotope-key-dates-grid .grid-sizer'
                }
            });
            $iGrid.imagesLoaded().progress( function() {
                $iGrid.isotope('layout');
            });
        }

    });

    $('.key-date-list-timeline').each(function() {
        $(this).find('.timeline-item .content .timeline-item-date').matchHeight();
    });

});;
$(document).ready(function() {
    
    // sponsor contact form
    var contactWrapper = $('.ev-sponsor-contact-form-wrapper');
    if (contactWrapper.length) {
        $('.ev-sponsor-contact-button').show();
        $('.ev-sponsor-contact-modal').on('shown.bs.modal', function () {
            resizeEmbedded($(this)); // from Pop-up - simple
        });
    }
});
;
$(document).ready(function() {
    
    // speaker contact form
    var contactWrapper = $('.ev-speaker-contact-form-wrapper');
    if (contactWrapper.length) {
        $('.ev-speaker-contact-button').show();
        $('.ev-speaker-contact-modal').on('shown.bs.modal', function () {
            resizeEmbedded($(this)); // from Pop-up - simple
        });
    }

});

;
$(document).ready(function(){
    
    /*
        function updateTiles(item){
        var $iGrid = item.closest('.isotope-speaker-grid');
        if ($iGrid){
            $iGrid.isotope('layout');
        }
    }
    $('.isotope-speaker-grid').each(function(index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry

        if (gutter > 0){
            $('.isotope-speaker-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }

        $iGrid.isotope ({
            layoutMode: layoutMode,
            itemSelector: '.isotope-speaker-grid .grid-item',
            percentPosition: true,
            masonry: {
                columnWidth: '.isotope-speaker-grid .grid-sizer'
            },
            fitColumns: {
                columnWidth: '.isotope-speaker-grid .grid-sizer'
            }
        });
        $iGrid.imagesLoaded().progress( function() {
            $iGrid.isotope('layout');
        });
    });
    matchAllHeights();

    $('.speaker-info').on('click', '.showhide-row', function (e) {
        e.preventDefault();
        var gridItem = $(this);
        var thisShowHide = gridItem.siblings('.speaker-showhide');
        if (thisShowHide.is( ":hidden" )) {
            thisShowHide.show();
            gridItem.parents('.speaker').addClass('selected');
            thisShowHide.slideDown(300, function() {
               gridItem.parents('.speaker').removeClass('selected');
               gridItem.children("a").toggle();
            });
        }
        else {
            thisShowHide.slideUp(300, function() {
               gridItem.parents('.speaker').removeClass('selected');
               gridItem.children("a").toggle();
            });
        }
        setTimeout(function(){
            matchAllHeights();
            updateTiles(gridItem);
        },350);
    });
    */

    $('.modal.speaker-modal').each(function() {
        console.log('speaker modal');
        var spkrModal = $(this);
        var iSrc = spkrModal.data("iframe-src");
        spkrModal.on('shown.bs.modal', function () {
            console.log('speaker modal shown');
            var modalBody = spkrModal.find('.modal-body');
            if (modalBody.find('iframe').length < 1) {
                console.log('insert iframe into speaker modal');
                var iFrame = $('<iframe class="speaker-modal-iframe" width="100%" height="100%" style="border: none;" src="' + iSrc + '"></iframe>');
                modalBody.prepend(iFrame);
            }
        });
    });
    
    function matchAllHeights() {
        $('.isotope-speaker-grid.view-tiles').each(function(){
            var grid = $(this);
            grid.find('.speaker-name-container.base-name .c-name').matchHeight();
            grid.find('.speaker-name-container.base-name .c-jobtitle').matchHeight();
            grid.find('.speaker-name-container.base-name .c-company').matchHeight();
            grid.find('.speaker.masonry').matchHeight();
        });
        refreshLayouts();
    }
    
    function hideItem(item, gotGrid){
        if (gotGrid){
            item.parent().hide();
        }
        else {
            item.hide();
        }
        
    }
    function showItem(item, gotGrid){
        if (gotGrid){
            item.parent().show();
        }
        else {
            item.show();
        }
    }
    
    $('.speaker.list, speaker.detailed').on('click', '.showhide-row', function (e) {
        e.preventDefault();
        var gridItem = $(this);
        var thisShowHide = gridItem.siblings('.speaker-showhide');
        if (thisShowHide.is( ":hidden" )) {
            thisShowHide.show();
            gridItem.parents('.speaker').addClass('selected');
            thisShowHide.slideDown(300, function() {
               gridItem.parents('.speaker').removeClass('selected');
               gridItem.children("a").toggle();
            });
        }
        else {
            thisShowHide.slideUp(300, function() {
               gridItem.parents('.speaker').removeClass('selected');
               gridItem.children("a").toggle();
            });
        }
    });
    
    // List filtration
    function filterSpeakerItems(tab, filter){
        var gotGrid = tab.find('.isotope-speaker-grid').length;
        
        tab.find('.speaker').each(function(idx, item){
            var row = $(item);
            showItem(row, gotGrid);

            var rowData = row.find('.filter-data');
            
            if (rowData){
                var hide = false;
                if (filter.firstName){
                    var fName = rowData.find('.first-name-filter-data').text().toLowerCase();
                    if (fName.indexOf(filter.firstName.toLowerCase()) < 0){
                        hide = true;
                    }
                }
                if (filter.lastName){
                    var lName = rowData.find('.last-name-filter-data').text().toLowerCase();
                    if (lName.indexOf(filter.lastName.toLowerCase()) < 0){
                        hide = true;
                    }
                }
                if (filter.company){
                    var lName = rowData.find('.company-filter-data').text().toLowerCase();
                    if (lName.indexOf(filter.company.toLowerCase()) < 0){
                        hide = true;
                    }
                }

                if (filter.link && filter.link.toLowerCase() !== 'all'){
                    var name = rowData.find('.first-name-filter-data').text().toLowerCase();
                    if (!name.startsWith(filter.link.toLowerCase())){
                        hide = true;
                    }
                }
                if (hide){
                    hideItem(row, gotGrid);
                }
            }
        });

        tab.find('.records-counter').text(tab.find('.speaker:visible').length);
    }

    $(".filter-button").click(function(event) {
        var tab = $(this).closest('.ev-speaker-list');

        event.preventDefault();

        var filter = {};
        var clear = $(this).hasClass('clear-filter');

        var searchTbxLast = tab.find('input.search-last-name');
        if (searchTbxLast.length){
            if(clear){
                searchTbxLast.val('');
            }
            filter.lastName = searchTbxLast.val();
        }
        var searchTbxFirst = tab.find('input.search-first-name');
        if (searchTbxFirst.length){
            if(clear){
                searchTbxFirst.val('');
            }
            filter.firstName = searchTbxFirst.val();
        }
        var searchTbxCompany = tab.find('input.search-company');
        if (searchTbxCompany.length){
            if(clear){
                searchTbxCompany.val('');
            }
            filter.company = searchTbxCompany.val();
        }


        filterSpeakerItems(tab, filter);
        refreshLayouts();
        tab.find('a.filter-az-link').removeClass('active');
    });

    $('a.filter-az-link').click(function(event){
        var link = $(this);
        var tab = link.closest('.ev-speaker-list');

        // if tabs found - prevent submission and filter client-side, otherwise use server-side filtration
        if (tab.length){
            event.preventDefault();
        }

        tab.find('a.filter-az-link').removeClass('active');
        link.addClass('active');

        filterSpeakerItems(tab, {link: link.text()});
        refreshLayouts();
    });

    function refreshLayouts(){
        setTimeout(function(){
            $('.isotope-speaker-grid').each(function(index) {
                 $(this).isotope('layout');
            });
        }, 100);
    }

    function isotopeLayouts(){
        
        $('.isotope-speaker-grid').each(function(index) {
            var $iGrid = $(this);
            var gutter = $iGrid.data('gutter') || 0;
            var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry
    
            if (gutter > 0){
                $('.isotope-speaker-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
            }
    
            $iGrid.isotope ({
                layoutMode: layoutMode,
                itemSelector: '.isotope-speaker-grid .grid-item',
                percentPosition: true,
                masonry: {
                    columnWidth: '.isotope-speaker-grid .grid-sizer'
                },
                fitColumns: {
                    columnWidth: '.isotope-speaker-grid .grid-sizer'
                }
            });
            $iGrid.imagesLoaded().progress( function() {
                $iGrid.isotope('layout');
            });
            
            $iGrid.on('click', '.showhide-row', function (e) {
                e.preventDefault();
                var gridItem = $(this);
                var thisShowHide = gridItem.siblings('.speaker-showhide');
                if (thisShowHide.is( ":hidden" )) {
                    thisShowHide.show();
                    gridItem.parents('.speaker').addClass('selected');
                    thisShowHide.slideDown(300, function() {
                       gridItem.parents('.speaker').removeClass('selected');
                       gridItem.children("a").toggle();
                    });
                }
                else {
                    thisShowHide.slideUp(300, function() {
                       gridItem.parents('.speaker').removeClass('selected');
                       gridItem.children("a").toggle();
                    });
                }
                setTimeout(function(){
                    matchAllHeights();
                    refreshLayouts();
                }, 350);
            });
            
            //
        });
        matchAllHeights();
        
    }
    // check for grid
    if ($('.isotope-speaker-grid').length){
        isotopeLayouts();
    }
    
    
});;

/**
 * Create audio previews for AudioLink content types (mirrors videoLinkPreview).
 */
var audioLinkPreview = (function (element, idx) {
    var self = this;
    self.elem = element;
    self.inputField = self.elem.find('input');
    self.audioCont = self.elem.find('.audio-embed-container');
    self.player = self.elem.find('.audio-player');
    self.idx = idx;

    self.getPlayerUrl = function () {
        var audioUrl = self.inputField.val();
        if (!audioUrl) {
            return null;
        }
        if (/(?:https?:\/\/)?(?:www\.)?soundcloud\.com\//.test(audioUrl)) {
            return 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(audioUrl);
        }
        var spotify = audioUrl.match(/open\.spotify\.com\/(track|album|playlist|episode|show)\/([A-Za-z0-9]+)/);
        if (spotify) {
            return 'https://open.spotify.com/embed/' + spotify[1] + '/' + spotify[2];
        }
        if (/(?:https?:\/\/)?(?:www\.)?music\.apple\.com\//.test(audioUrl)) {
            return audioUrl.replace(/(?:https?:\/\/)?(?:www\.)?music\.apple\.com/, 'https://embed.music.apple.com');
        }
        var tidal = audioUrl.match(/tidal\.com\/(?:browse\/)?track\/([0-9]+)/);
        if (tidal) {
            return 'https://embed.tidal.com/tracks/' + tidal[1];
        }
        var ytMusic = audioUrl.match(/music\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})/);
        if (ytMusic) {
            return 'https://www.youtube.com/embed/' + ytMusic[1];
        }
        var ytMusicPlaylist = audioUrl.match(/music\.youtube\.com\/playlist\?list=([A-Za-z0-9_-]+)/);
        if (ytMusicPlaylist) {
            return 'https://www.youtube.com/embed/videoseries?list=' + ytMusicPlaylist[1];
        }
        return null;
    };

    self.setPlayer = function () {
        var playerUrl = self.getPlayerUrl();
        if (playerUrl) {
            self.player.attr('src', playerUrl);
            if (self.audioCont.css('display') === 'none') {
                self.audioCont.slideDown(500);
            }
        } else {
            self.audioCont.slideUp(500);
        }
    };

    self.inputField.on('change', function () {
        self.setPlayer();
    });
    self.setPlayer();
});

var audioLinks = {};
var buildAudioLinks = function () {
    $('.e-audio-link').each(function () {
        var audioLinkCont = $(this);
        var existingId = audioLinkCont.attr('id');
        if (!audioLinks[existingId]) {
            var r = (Math.random() + 1).toString(36).substring(4);
            var idx = 'audio-link-' + r;
            audioLinkCont.attr('id', idx);
            audioLinks[idx] = new audioLinkPreview(audioLinkCont, idx);
        }
    });
};

if (typeof jQuery !== 'undefined' && jQuery.validator) {
    jQuery.validator.addMethod('audioUrl', function (value, element) {
        if (value === '') {
            return true;
        }
        return /(?:https?:\/\/)?(?:www\.)?soundcloud\.com\//.test(value) ||
            /open\.spotify\.com\/(track|album|playlist|episode|show)\/[A-Za-z0-9]+/.test(value) ||
            /(?:https?:\/\/)?(?:www\.)?music\.apple\.com\//.test(value) ||
            /tidal\.com\/(?:browse\/)?track\/[0-9]+/.test(value) ||
            /music\.youtube\.com\/(?:watch\?v=[A-Za-z0-9_-]{11}|playlist\?list=[A-Za-z0-9_-]+)/.test(value);
    }, 'Invalid audio link. Provide a SoundCloud, Spotify, Apple Music, Tidal or YouTube Music URL.');
}

$(document).ready(function () {
    buildAudioLinks();
});

$(document).on('afterProductAdd', function (event, newProductUUID, response) {
    buildAudioLinks();
});

// Swap the examples expander chevron (right when collapsed, down when expanded). Bootstrap 4
// collapse handles the show/hide; these delegated handlers only toggle the icon.
$(document).on('show.bs.collapse', '.provs-eg', function () {
    $('[data-target="#' + this.id + '"] i').removeClass('fa-chevron-circle-right').addClass('fa-chevron-circle-down');
});
$(document).on('hide.bs.collapse', '.provs-eg', function () {
    $('[data-target="#' + this.id + '"] i').removeClass('fa-chevron-circle-down').addClass('fa-chevron-circle-right');
});
;

/**
 * Dedicated uploader for AudioUpload content types — accepts only mp3/wav. ~aa~
 */
var defaultAllowedAudioExtensions = ['mp3', 'wav'];
function initAudioUploaders(index, elem) {
    var loaderCtrl = $(elem).find('.fine-uploader-ctrl');
    var productCode = loaderCtrl.parents('.forms') ? loaderCtrl.parents('.forms').data('product-code') : null;
    var formUUID = loaderCtrl.parents('form')[0] ? loaderCtrl.parents('form')[0].id : null;
    var baseApiUrl = getFileUploadApiUrl();
    var loaderElement = $(elem).find('.image-uploader, .fine-uploader')[0];
    var oldValueElement = $(elem).find('.old_value');
    var uploader = new qq.FineUploader({
        debug: false,
        template: 'fineuploader-template',
        element: loaderElement,
        request: {
            endpoint: productCode ? baseApiUrl + '/' + productCode : baseApiUrl,
            params: { formUUID: formUUID }
        },
        deleteFile: { enabled: true, method: 'DELETE', endpoint: baseApiUrl },
        validation: {
            allowedExtensions: defaultAllowedAudioExtensions,
            itemLimit: 1,
            sizeLimit: 41943040
        },
        messages: { sizeError: '{file} is too large, maximum file size is 40MB' },
        thumbnails: {
            placeholders: {
                notAvailablePath: 'https://evessio.s3-eu-west-1.amazonaws.com/admin/img/ico_file.png'
            }
        },
        uuidName: 'uuid',
        callbacks: {
            onSubmit: function (id, name) {
                var promise = new qq.Promise();
                loaderCtrl.parent().find('.qq-upload-button-selector').addClass('got-file');
                promise.success();
                return promise;
            },
            onComplete: function (id, name, response) {
                if (response.success) {
                    var serverPathToFile = response.filePath, $fileItem = $(this.getItemByFileId(id));
                    $fileItem.find('.qq-upload-file').attr('href', serverPathToFile);
                    loaderCtrl.parent().find('.qq-upload-button-selector').addClass('got-file');
                    loaderCtrl.val(response.file_value);
                    loaderCtrl.trigger('change');
                    notificationManager.success('File successfully uploaded');
                    $(document).trigger('formFileUploadComplete', {
                        productCode: productCode, formUUID: formUUID, loaderElement: loaderElement
                    });
                }
            },
            onSubmitDelete: function (id) {
                if (loaderCtrl.attr('required') === 'required') {
                    loaderCtrl.val('');
                    loaderCtrl.trigger('change');
                    this.cancel(id);
                    notificationManager.success('Please note: the old file is kept if you do not choose another.');
                    loaderCtrl.parent().find('.qq-upload-button-selector').removeClass('got-file');
                }
            },
            onDeleteComplete: function (id, name, response) {
                loaderCtrl.val('');
                loaderCtrl.trigger('change');
                loaderCtrl.parent().find('.qq-upload-button-selector').removeClass('got-file');
                $(document).trigger('formFileUploadDeleteComplete', {
                    productCode: productCode, formUUID: formUUID, loaderElement: loaderElement
                });
            }
        }
    });
    $(loaderElement).data('fineUploader', uploader);

    var uploaded = loaderCtrl.attr('uploader-hidden');
    if (uploaded !== '') {
        loaderCtrl.val(uploaded);
        oldValueElement.val(uploaded);
        var file = { name: uploaded.split('/').reverse()[0], uuid: uploaded.split('/').reverse()[1] };
        uploader.addInitialFiles([file]);
        loaderCtrl.parent().find('.qq-upload-file').attr('href', uploaded);
        loaderCtrl.parent().find('.qq-upload-button-selector').addClass('got-file');
    }
    if (loaderCtrl.data('disabled')) {
        $(elem).find('.qq-upload-delete, .qq-upload-button').hide();
    }
}

$(document).ready(function () {
    if (!document.getElementById('fineuploader-template') && typeof templateStr !== 'undefined') {
        $('<script>' + templateStr + '</script>')
            .attr('type', 'text/template')
            .attr('id', 'fineuploader-template')
            .appendTo('body');
    }
    $('.audio-upload').each(function (index, elem) {
        initAudioUploaders(index, elem);
    });
});
;
$(document).ready(function(){

    $('.ev-sponsor-list .filter-checkbox').click(function(){
        var cat = $(this);
        var checkbox = cat.find('input[type="checkbox"]');
        cat.toggleClass('active');
        checkbox.prop("checked", !checkbox.prop("checked"));
    });



    $('.isotope-sponsor-grid').each(function(index) {
        var $iGrid = $(this);
        var gutter = $iGrid.data('gutter') || 0;
        var itemSelector = $iGrid.data('item-selector') || '.isotope-sponsor-grid .grid-item';
        
        var colWidth = $iGrid.data('col-width') || '.isotope-sponsor-grid .grid-sizer';
        
        var doFitWidth = $iGrid.data('fit-width') || false;
        var fitWidth = doFitWidth && colWidth ? true : false;
        var percentPosition = fitWidth ? false : true;
        var layoutMode = $iGrid.data('mode') || 'masonry'; // default to masonry

        if (gutter > 0){
            $('.isotope-sponsor-grid .grid-item').css('border', 'solid ' + gutter+'px rgba(255,255,255,0)' );
        }
        //console.log('gutter >> ', gutter, 'itemSelector >> ', itemSelector, 'colWidth >> ', colWidth, 'doFitWidth', doFitWidth, 'fitWidth', fitWidth, 'percentPosition', percentPosition, 'layoutMode', layoutMode );

        $iGrid.isotope ({
            layoutMode: layoutMode,
            itemSelector: itemSelector,
            percentPosition: percentPosition,
            masonry: {
                columnWidth: colWidth,
                isFitWidth: fitWidth
            },
            fitColumns: {
                columnWidth: colWidth,
                isFitWidth: fitWidth
            }
        });
        $iGrid.imagesLoaded().progress( function() {
          $iGrid.isotope('layout');
        });


        $iGrid.on('click', '.showhide-row', function () {
            var gridItem = $(this);
            var thisShowHide = gridItem.siblings('.sponsor-showhide');
            if (thisShowHide.is( ":hidden" )) {
                thisShowHide.show();
                $iGrid.isotope('layout');
                gridItem.parents('.sponsor').addClass('selected');

            }
            else {
                thisShowHide.slideUp(300, function() {
                   $iGrid.isotope('layout');
                   gridItem.parents('.sponsor').removeClass('selected');
                });
            }

        });

    });

    $(window).on('shown.bs.modal', function() { 
        $('.sponsor.slider .owl-carousel').trigger('stop.owl.autoplay');
    });
    $(window).on('hidden.bs.modal', function() { 
        $('.sponsor.slider .owl-carousel').trigger('play.owl.autoplay');
    });
    
});;

$(document).ready(function() {
    $('.ev-section-divider').each(function(index, el) {
        var sectionElem = $(this);
        var sectionHeight = sectionElem.data('section-height');
        var youtubeCode = sectionElem.data('youtube-code');
        var youtubeImgAlt = (typeof sectionElem.data('img-alt') !== 'undefined') ? sectionElem.data('img-alt') : false;
        
        var sizeUnits = sectionHeight ? sectionHeight.match(/(\d+)(%|px)/) : null;

        var color = $(el).css('background-color');
        var wrapper = $(el).parent('.ev-section-divider-wrapper');

        $(wrapper).css('background-color', color);

        if (sizeUnits) {
            sectionElem.data('setHeight', sizeUnits[1]);
            sectionElem.data('units', sizeUnits[2]);
            sectionResize(sectionElem);
            
            $(window).resize(function() {
                sectionResize(sectionElem);
            });
        }
        if (youtubeCode){
            console.log('YT', youtubeCode);
            $(wrapper).tubular({videoId: youtubeCode});
            //sectionElem.tubular({videoId: youtubeCode});
        }
    });
});
function sectionResize(section) {
    if (section.data('units') && section.data('units') === '%'){
        sectionHeight = Math.round(parseInt(section.data('setHeight'))/100 * window.innerHeight);
        section.css('height', sectionHeight);
    }
    else if (section.data('units') && section.data('units') === 'px'){
        section.css('height', section.data('setHeight'));
    }
};

// Order-independent marketing-consent gate. If the shared gate (from
// content_type_tool_libraries.js) hasn't installed yet — a script load-order race, which
// on reload was silently injecting video BEFORE consent — we queue the callback on a stub
// the library drains when it installs the real gate. If no real gate appears within the
// timeout (an event with no consent library at all), we run the callback anyway so video
// still shows: fully backwards compatible with events that never had the gate.
function evWhenMediaConsent(cb){
    // Not opted into media consent (no server attribute, no JS var)? Then this event
    // behaves exactly as it always did: inject immediately, with ZERO dependency on the
    // shared library and no delay. This is the default and covers every existing event,
    // so they are byte-for-byte backwards compatible. Only opted-in events use the gate.
    var attr = document.documentElement.getAttribute('data-require-media-consent');
    var optedIn = window.EVESSIO_REQUIRE_MEDIA_CONSENT === true ||
                  (attr !== null && attr !== 'false' && attr !== '0');
    if (!optedIn){ console.log('[evessio media][VideoPlayer] not opted in — injecting immediately (unchanged)'); cb(); return; }

    var g = window.EVESSIO_whenMediaConsent;
    if (typeof g === 'function' && !g.__evStub){ console.log('[evessio media][VideoPlayer] shared gate present — deferring embed behind consent'); return g(cb); }   // real gate present
    // install / reuse a queueing stub the library knows how to flush
    console.log('[evessio media][VideoPlayer] shared gate not loaded yet — queueing embed until library installs it');
    if (!g || !g.__evStub){
        g = function(fn){ g.__q.push(fn); };
        g.__evStub = true;
        g.__q = [];
        window.EVESSIO_whenMediaConsent = g;
    }
    g.__q.push(cb);
    setTimeout(function(){                       // no real gate ever arrived -> run un-gated
        var cur = window.EVESSIO_whenMediaConsent;
        if (cur && cur.__evStub){
            var i = cur.__q.indexOf(cb);
            if (i > -1){ console.warn('[evessio media][VideoPlayer] ⚠ no shared gate after 4s — injecting embed un-gated (no consent library on page?)'); cur.__q.splice(i, 1); cb(); }
        }
    }, 4000);
}

function getVideoPLayer(playerUrl, playerHeight, playerId, autoPlay, loop){
    
    var replaceVimeo = function(matched,$1,$2,$3,$4,videoId,sharing) {
        var url = '//player.vimeo.com/video/' + videoId;
        var paramStr = ['dnt=1'];   // do-not-track: reduce Vimeo's cookie/tracking footprint
        if (sharing) { paramStr.push('h=' + sharing); }
        if (autoPlay) { paramStr.push('autoplay=1&muted=1&autopause=0'); }
        if (loop) { paramStr.push('loop=1'); }
        if (paramStr.length) {
            url += '?' + paramStr.join('&');
        }
        return '<iframe id="'+playerId+'" src="'+ url +'" width="100%" height="'+playerHeight+'" frameborder="0" class="embed-responsive-item" webkitallowfullscreen mozallowfullscreen allowfullscreen></iframe>';
    };

    var playerHtml = playerUrl.
        replace(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=|shorts)?([^\ ]+)/g,
        '<iframe id="'+playerId+'" width="100%" height="'+playerHeight+'" src="https://www.youtube-nocookie.com/embed/$1?vq=hd1080'+(autoPlay ? '&autoplay=1&mute=1': '')+(loop ? '&playlist=$1&loop=1': '')+'" frameborder="0" class="embed-responsive-item" allowfullscreen></iframe>').
        replace(/(https?:\/\/)?(www\.)?(player\.)?vimeo\.com\/([a-z]*\/)*([0-9]{6,11})\/?(.*)/g, replaceVimeo);
    return playerHtml;
    
}

// Use document.ready (like SectionDivider/Header) rather than $(window).load. If this
// script is attached after the window 'load' event has already fired, a load handler
// never runs — whereas jQuery fires a late-attached ready handler immediately. When the
// block is skipped the consent gate inside it never registers, so gated videos stay
// blank after consent. We only read data attributes here, so ready is the right hook.
$(document).ready(function(){
    if ($('.ev-video-player').length){
        $('.ev-video-player').each(function(){
            var player = $(this);
            var playerUrl = player.data('video-url');
            var playerHeight = player.data('player-height');
            var playerId = player.data('player-id');
            var autoPlay = player.data('autoplay') === true;
            //console.log('autoPlay', autoPlay);
            var loop = player.data('loop') === true;
            //console.log('ev-video-player', playerUrl);
            var playerHtml = getVideoPLayer(playerUrl, playerHeight, playerId, autoPlay, loop);
            
            if (playerHtml.startsWith("<iframe")){
                // Defer the third-party embed behind marketing consent when the event
                // opts in. evWhenMediaConsent is order-independent: it queues if the shared
                // gate hasn't installed yet, and falls back to immediate injection when no
                // gate ever appears (older library / no consent manager) — so an event
                // without the gate behaves exactly as before, with no consent bypass race.
                evWhenMediaConsent(function () {
                    console.log('[evessio media][VideoPlayer] ? injecting embed', playerId, '—', playerUrl);
                    player.html(playerHtml);
                });
            }
            else {
                player.html('<a href="'+playerUrl+'" target="_new">'+playerUrl+'</a>');
                player.css('height','auto');
                player.css('width','auto');
            }
        });
    }
});
;
