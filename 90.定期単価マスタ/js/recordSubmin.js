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
      record.day_申請期間_From.value &&
      record.day_申請期間_To.value
    ) {
      const startDate = new Date(record.day_申請期間_From.value);
      const endDate = new Date(record.day_申請期間_To.value);
    
      if (endDate < startDate) {
        record.day_申請期間_To.error = '申請期間（From）以降の日付を入力して下さい';
        errFlg = true;
      } else {
        record.day_申請期間_To.error = null;
      }
    }
  
    if (errFlg) {
      event.error = '入力エラーがあります。画面のエラー箇所を確認願います。';
    }
    return event;
  });

})();
