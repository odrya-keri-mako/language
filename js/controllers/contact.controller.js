;(function(window, angular) {

  'use strict';

  angular.module('app')
  .controller('contactController', [
    '$state',
    '$rootScope',
    '$scope',
    '$timeout',
    'REGEX',
    'lang',
    'util',
    function($state, $rootScope, $scope, $timeout, REGEX, lang, util) {
      console.log('Contact controller...');

      // Set local methods
      const methods = {

        // Model defaults
        defaults: () => {
          return {
            prefix_name: null,
            first_name: null,
            middle_name: null,
            last_name: null,
            postfix_name: null,
            gender: null,
            born: null,
            email: null,
            password: null,
            address: null,
            phone: null,
            subject: null,
            message: null
          };
        },

        // Get form-specific directive API
        getFormUi: () => $scope.contactForm?.cmn,

        // Set focus to first invalid
        setFocus: (isReset=false) => {
          $timeout(() => {
            const ui = methods.getFormUi();
            ui?.focus();
            if (isReset)
              ui?.resetFormState();
          });
        }
      };

      // Get language name order rule
      $scope.nameOrder = lang.rule;

      // Set model
      $scope.model = { ...methods.defaults() };

      // Set regular expressions for validation
      $scope.REGEX = REGEX;

      // Set control modes
      $scope.controlModes = [];
      $scope.controlMode = null;

      // Initialize control mode selection
      $scope.$watch(
        () => methods.getFormUi(),
        (ui) => {
          if (!ui) return;
          $scope.controlModes = ui.getModes();
          $scope.controlMode = ui.getMode();
        }
      );

      // Set scope methods
      $scope.methods = {

        // Send
        send: () => {

          // Check form validation
          if (!methods.getFormUi()?.validate()) {
            methods.setFocus();
            return;
          }

          let content = util.capitalize($rootScope.lang.data['send_data']);
          if (confirm(`${content}?`)) {
            content = util.capitalize($rootScope.lang.data["data_sending_success"]);
            const data  = {... $scope.model};
            data.born   = util.dateToStr(data.born);
            console.log(data);
            alert(`${content}!`);
          } else methods.setFocus();
        },

        // Cancel
        cancel: () => {
          let content = $rootScope.lang.data['data_will_be_lost_are_sure_leave'];
          if (confirm(`${content}?`))
                $state.go('home');
          else  methods.setFocus();
        },

        // Restore
        restore: () => {

          // Get form controller
          const form = $scope.contactForm;
          if (!form) return;

          let content = $rootScope.lang.data['data_will_be_lost_are_sure_restore'];
          if (confirm(`${content}?`)) {

                  // Cancel pending changes
                  form.$rollbackViewValue();

                  // Reset model
                  $scope.model = { ...methods.defaults() };
                  $scope.showPassword = false;

                  // Reset form state and set focus
                  methods.setFocus(true);
          } else  methods.setFocus();
        },

        // Clear gender
        clearGender: () => {

          // Get form API
          const ui = methods.getFormUi();
          if (!ui) return;

          // Clear model
          $scope.model.gender = null;

          // Set focus and reset radio group state
          $timeout(() => {
            ui.focusField('gender', false);
            ui.resetFieldState('gender');
          });
        },

        // Control mode changed
        controlModeChanged: () => {
          methods.getFormUi()?.setMode($scope.controlMode);
          methods.setFocus();
        }
      };
    }
  ]);
  
})(window, angular);