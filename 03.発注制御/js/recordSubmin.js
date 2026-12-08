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

    if (record.rdo_定期作業開始予約フラグ.value === '予約中') {
      if (!record.day_作業開始予約日付_定期.value) {
        record.day_作業開始予約日付_定期.error = '日付を入力してください';
        errFlg = true;
      }
    }

    if (record.rdo_定期発注実行予約フラグ.value === '予約中') {
      if (!record.day_予約実行日付_定期.value) {
        record.day_予約実行日付_定期.error = '日付を入力してください';
        errFlg = true;
      }
    }

    if (record.rdo_変更作業開始予約フラグ.value === '予約中') {
      if (!record.day_作業開始予約日付_変更.value) {
        record.day_作業開始予約日付_変更.error = '日付を入力してください';
        errFlg = true;
      }
    }

    if (record.rdo_変更発注実行予約フラグ.value === '予約中') {
      if (!record.day_予約実行日付_変更.value) {
        record.day_予約実行日付_変更.error = '日付を入力してください';
        errFlg = true;
      }
    }

    if (errFlg) {
      event.error = '入力エラーがあります。画面のエラー箇所を確認願います。';
    }
    return event;
  });

})();
