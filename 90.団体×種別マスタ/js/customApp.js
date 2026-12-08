(function() {
  'use strict';

  const eventsKanriNo = [
        'app.record.edit.change.txt_管理番号_連番',
        'app.record.create.change.txt_管理番号_連番',
        'app.record.edit.change.txt_都道府県番号',
        'app.record.create.change.txt_都道府県番号',
  ];
  kintone.events.on(eventsKanriNo, function(event) { 

    let record = event.record;

    // 管理番号_連番：3桁の数字チェック
    if (!/^[0-9]{3}$/.test(record.txt_管理番号_連番.value || '')) {
      record.txt_管理番号_連番.error = "３桁の数字で入力してください";
      return event;
    }
    record.txt_管理番号_連番.error = null;

    // 都道府県番号：2桁の数字チェック
    if (!/^[0-9]{2}$/.test(record.txt_都道府県番号.value || '')) {
      record.txt_都道府県番号.error = "２桁の数字で入力してください";
      return event;
    }
    record.txt_都道府県番号.error = null;

    record.txt_管理番号.value = record.txt_都道府県番号.value + record.txt_管理番号_連番.value;
    return event;
  });

})();
