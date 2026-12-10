;(function(window, angular) {

  'use strict';

  angular.module('app')
  .controller('aboutController', [
    '$scope',
    'lang',
    function($scope, lang) {
      console.log('About controller...');

      // Get laqnguage name order rule
      $scope.nameOrder = lang.rule;

      // Set contact person name
      $scope.contactName = {
        prefix_name: "Dr.", 
        first_name: "Thomas", 
        middle_name: "Sullivan", 
        last_name: "Magnum", 
        postfix_name: "Jr."  
      }
    }
  ]);
  
})(window, angular);