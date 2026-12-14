;(function(window, angular) {

  'use strict';

  angular.module('app')
  .controller('headerController', [
    '$scope',
    function($scope) {
      console.log('Header controller...');
    }
  ]);
  
})(window, angular);