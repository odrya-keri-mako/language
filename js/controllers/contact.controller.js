;(function(window, angular) {

  'use strict';

  angular.module('app')
  .controller('contactController', [
    '$rootScope',
    '$scope',
    '$timeout',
    'REGEX',
    'lang',
    'util',
    function($rootScope, $scope, $timeout, REGEX, lang, util) {
      console.log('Contact controller...');

      // Set control mode
      $scope.controlMode = "touched";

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
        getFormUi: () => $scope.contactForm?.cmn
      };

      // Get language name order rule
      $scope.nameOrder = lang.rule;

      // Set model
      $scope.model = { ...methods.defaults() };

      // Set regular expressions for validation
      $scope.REGEX = REGEX;

      // Set scope methods
      $scope.methods = {

        // Send
        send: () => {
          let content = util.capitalize($rootScope.lang.data['send_data']);
          if (confirm(`${content}?`)) {
            content = util.capitalize($rootScope.lang.data["data_sending_success"]) + "!";
            const keys = Object.keys($scope.model);
            if (keys.length) {
              content += ("\n" + "-".repeat(20));
              Object.keys($scope.model).forEach(k => {
                content += ("\n" + k + ": " + ($scope.model[k] ?? ''));
              });
              content += ("\n" + "-".repeat(20));
            }
            alert(content);
          } else  $timeout(() => methods.getFormUi()?.focus());
        },

        // Cancel
        cancel: () => {

          // Get form controller
          const form = $scope.contactForm;
          if (!form) return;

          // Cancel pending changes
          form.$rollbackViewValue();

          // Reset model
          $scope.model = { ...methods.defaults() };
          $scope.showPassword = false;

          // Reset form state and set focus
          $timeout(() => {
            const ui = methods.getFormUi();
            ui?.focus();
            ui?.resetFormState();
          });
        },

        // Clear input
        clearInput: (key) => {

          // Check form API
          if (!methods.getFormUi()) return;

          // Clear model
          $scope.model[key] = null;

          // Set focus and reset input state
          $timeout(() => {
            const ui = methods.getFormUi();
            ui?.focusField(key, false);
            ui?.resetFieldState(key);
          });
        }
      };
    }
  ]);
  
})(window, angular);