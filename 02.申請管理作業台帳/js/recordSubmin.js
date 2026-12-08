(function() {
  'use strict';

  // 追加／編集保存実行前制御
  const events = [
        'app.record.edit.submit',
        'app.record.create.submit',
        'app.record.index.edit.submit'
  ];
  kintone.events.on(events, async function(event) {

    const record = event.record;
    const kanriNo = record.lok_管理番号.value;

    // 管理番号が空の場合はチェックしない
    if (!kanriNo) {
      return event;
    }

    // 検索条件
    let query = 'lok_管理番号 = "' + kanriNo.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';

    // 編集時は自分自身のレコードを除外
    if (event.type === 'app.record.edit.submit' || event.type === 'app.record.index.edit.submit') {
      query += ' and レコード番号 != ' + event.recordId;
    }
    query += ' limit 1';

    try {

      // 同じ管理番号のレコードを検索
      const resp = await kintone.api(
        kintone.api.url('/k/v1/records.json', true),
        'GET',
        {
          app: kintone.app.getId(),
          query: query,
          fields: ['レコード番号']
        }
      );

      // 重複が存在する場合
      if (resp.records.length > 0) {
        record.lok_管理番号.error = 'この管理番号は既に登録されています';

        event.error = '入力エラーがあります。画面のエラー箇所を確認願います。';
      }

    } catch (error) {
      console.error(error);
      event.error = '保存時の処理に失敗しました。';
    }

    return event;

  });

})();
