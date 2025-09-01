// const app = getApp();
// const langData = require('../../utils/lang.js');

// Component({
//   properties: {
//     currentPage: {
//       type: String,
//       value: ''
//     }
//   },
//   data: {
//     lang: app.globalData.lang,
//     text: {}
//   },
//   lifetimes: {
//     attached() {
//       this.setData({ text: langData[this.data.lang] });
//     }
//   },
//   methods: {
//     goHome() {
//       if (this.data.currentPage !== 'home') {
//         wx.redirectTo({ url: '/pages/index/index' });
//       }
//     },
//     goReports() {
//       if (this.data.currentPage !== 'reports') {
//         wx.redirectTo({ url: '/pages/reports/reports' });
//       }
//     },
//     goResources() {
//       if (this.data.currentPage !== 'resources') {
//         wx.redirectTo({ url: '/pages/resources/resources' });
//       }
//     },
//     goProfile() {
//       if (this.data.currentPage !== 'profile') {
//         wx.redirectTo({ url: '/pages/profile/profile' });
//       }
//     }
//   }
// });

import { LangText, LangKey } from '../../types/lang';
import langData from '../../utils/lang';

const app = getApp<{ globalData: { lang: LangKey } }>();

Component({
  properties: {
    currentPage: { type: String, value: '' }
  },

  data: {
    lang: app.globalData.lang,
    text: {} as LangText
  },

  lifetimes: {
    attached() {
      this.setData({ text: langData[this.data.lang] });
    }
  },

  methods: {
    goPage(page: string) {
      if (this.data.currentPage !== page) {
        wx.redirectTo({ url: `/pages/${page}/${page}` });
      }
    },
    goHome() { this.goPage('index'); },
    goReports() { this.goPage('reports'); },
    goResources() { this.goPage('resources'); },
    goProfile() { this.goPage('profile'); }
  }
});
