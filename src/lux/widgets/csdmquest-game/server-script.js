/* global x_1925408_csdmgame */
// CSDM Quest game widget server script: {action: 'api', method: '<name>', args: '<JSON array>'}
// -> x_1925408_csdmgame.CsdmQuestApi. Only the calls the game makes are allowed; the API checks that the
// session belongs to the caller.
var API_METHODS = {
  startSession: 1,
  clearStep: 3,
  completeSession: 2,
  getLeaderboard: 0,
  resetSession: 1
};

export default function server(data, _options, input) {
  if (!input || input.action !== 'api') return;
  var method = String(input.method || '');
  if (!Object.prototype.hasOwnProperty.call(API_METHODS, method)) {
    data.isError = true;
    data.errorMessage = gs.getMessage('Unknown method') + ': ' + method;
    return;
  }
  try {
    var args = input.args;
    if (typeof args === 'string') args = JSON.parse(args);
    if (!Array.isArray(args)) args = [];
    args = args.slice(0, API_METHODS[method]);
    var api = new x_1925408_csdmgame.CsdmQuestApi();
    data.result = api[method].apply(api, args);
  } catch (e) {
    gs.error('CSDM Quest api ' + method + ': ' + e.message);
    data.isError = true;
    data.errorMessage = gs.getMessage('Server error') + ': ' + e.message;
  }
}
