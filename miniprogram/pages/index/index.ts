// Page({
//   onLoad() {
//     this.updateLang(getApp().globalData.lang);
//   },

//   onLangChange(newLang) {
//     this.updateLang(newLang);
//   },

//   updateLang(lang) {
//     const langData = require('../../utils/lang.js')[lang];
//     this.selectComponent('#bodyComp')?.setData({ text: langData });
//     this.selectComponent('#footerComp')?.setData({ text: langData });
//   }
// });

import langData from '../../utils/lang.js';
import { LangKey } from '../../types/lang.js';

Page({
  onLoad() {
    this.updateLang(getApp().globalData.lang as LangKey);
  },

  onLangChange(newLang: LangKey) {
    this.updateLang(newLang);
  },

  updateLang(lang: LangKey) {
    const data = langData[lang];
    this.selectComponent('#bodyComp')?.setData({ text: data });
    this.selectComponent('#footerComp')?.setData({ text: data });
  }
});

