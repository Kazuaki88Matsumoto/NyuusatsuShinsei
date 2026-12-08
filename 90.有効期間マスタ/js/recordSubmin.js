(function() {
  'use strict';

  // 追加／編集保存実行前制御
  const events = [
        'app.record.edit.submit',
        'app.record.create.submit',
        'app.record.index.edit.submit'
  ];
  kintone.events.on(events, async function(event) {
    let record = event.record;
    let errFlg = false;

    if (
      record.day_有効期間開始日.value &&
      record.day_有効期間終了日.value
    ) {
      const startDate = new Date(record.day_有効期間開始日.value);
      const endDate = new Date(record.day_有効期間終了日.value);
    
      if (endDate < startDate) {
        record.day_有効期間終了日.error = '有効期間開始日以降の日付を入力して下さい';
        errFlg = true;
      } else {
        record.day_有効期間終了日.error = null;
      }
    }

    if (
      record.day_受付開始日.value &&
      record.day_受付終了日.value
    ) {
      const startDate = new Date(record.day_受付開始日.value);
      const endDate = new Date(record.day_受付終了日.value);
    
      if (endDate < startDate) {
        record.day_受付終了日.error = '受付開始日以降の日付を入力して下さい';
        errFlg = true;
      } else {
        record.day_受付終了日.error = null;
      }
    }
  
    if (errFlg) {
      event.error = '入力エラーがあります。画面のエラー箇所を確認願います。';
    }
    return event;
  });

})();
