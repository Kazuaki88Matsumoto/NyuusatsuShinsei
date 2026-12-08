(function() {
  'use strict';

  // 詳細表示、追加／編集表示制御
  const eventsDisabled = [
        'app.record.detail.show',
        'app.record.create.show',
        'app.record.edit.show'
  ];
  kintone.events.on(eventsDisabled, async function(event) {

    let record = event.record;

    record.txt_管理番号.disabled = true;

    return event;
  });

})();
