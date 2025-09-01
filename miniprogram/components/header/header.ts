// const app = getApp();
// const langData = require('../../utils/lang.js');

// Component({
//   data: {
//     lang: app.globalData.lang,
//     text: {}
//   },
//   methods: {
//     setLang(e) {
//       const selectedLang = e.currentTarget.dataset.lang;
//       app.globalData.lang = selectedLang;
//       this.setData({ lang: selectedLang, text: langData[selectedLang] });

//       // Notify other components/pages to update
//       const pages = getCurrentPages();
//       const currentPage = pages[pages.length - 1];
//       if (currentPage.onLangChange) currentPage.onLangChange(selectedLang);
//     }
//   },
//   lifetimes: {
//     attached() {
//       this.setData({ text: langData[this.data.lang] });
//     }
//   }
// });
import { LangText, LangKey } from '../../types/lang.js';
import langData from '../../utils/lang.js';

const app = getApp<{ globalData: { lang: LangKey } }>();

Component({
  data: {
    lang: app.globalData.lang,
    text: {} as LangText
  },

  methods: {
    setLang(e: WechatMiniprogram.TouchEvent) {
      const selectedLang = e.currentTarget.dataset.lang as LangKey;
      app.globalData.lang = selectedLang;
      this.setData({ lang: selectedLang, text: langData[selectedLang] });

      const pages = getCurrentPages();
      const currentPage = pages[pages.length - 1] as any;
      if (currentPage.onLangChange) currentPage.onLangChange(selectedLang);
    }
  },

  lifetimes: {
    attached() {
      this.setData({ text: langData[this.data.lang] });
    }
  }
});
