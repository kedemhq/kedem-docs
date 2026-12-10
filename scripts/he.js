// Hebrew labels for the documentation.ai interface.
// ponytail: exact-match map; if documentation.ai renames a label it simply stays English.
(function () {
  var T = {
    'Search': 'חיפוש',
    'Search...': 'חיפוש...',
    'Ask AI': 'שאלו את ה־AI',
    'Ask a question': 'שאלו שאלה',
    'Send question': 'שליחה',
    'Copy page': 'העתקת הדף',
    'More page actions': 'פעולות נוספות',
    'On this page': 'בדף זה',
    'Was this page helpful?': 'האם הדף עזר לך?',
    'Yes': 'כן',
    'No': 'לא',
    'Yes, this page was helpful': 'כן, הדף עזר לי',
    'No, this page was not helpful': 'לא, הדף לא עזר לי',
    'Previous': 'הקודם',
    'Next': 'הבא',
    'Last updated': 'עודכן',
    'today': 'היום',
    'yesterday': 'אתמול',
    'Built with': 'נבנה עם',
    'Appearance': 'מראה',
    'System': 'לפי המכשיר',
    'Light': 'בהיר',
    'Dark': 'כהה',
    'Toggle theme': 'החלפת מצב תצוגה',
    'Open sidebar navigation': 'פתיחת התפריט',
    'Breadcrumb': 'נתיב',
    'Copy link to section': 'העתקת קישור לסעיף',
    'No results found': 'לא נמצאו תוצאות',
    'No results': 'לא נמצאו תוצאות',
    'Recent searches': 'חיפושים אחרונים',
    'Copied!': 'הועתק!',
    'Copied': 'הועתק',
    'Copy': 'העתקה',
    'Close': 'סגירה',
    // Feedback survey
    'What did you like about this page?': 'מה אהבת בדף?',
    'Easy to understand': 'קל להבנה',
    'Solved my problem': 'פתר את הבעיה שלי',
    'Helped me get started faster': 'עזר לי להתחיל מהר יותר',
    'Made it easy to find what I needed': 'קל היה למצוא את מה שחיפשתי',
    'Something else': 'משהו אחר',
    'How can we improve this page?': 'איך אפשר לשפר את הדף?',
    'Hard to understand': 'קשה להבנה',
    'Incorrect or out of date': 'לא מדויק או לא מעודכן',
    'Missing the information I need': 'חסר המידע שחיפשתי',
    'Needs better organization': 'צריך סדר טוב יותר',
    '(Optional) Could you share more about your experience?': '(לא חובה) רוצים לספר עוד?',
    'Submit feedback': 'שליחה',
    'Cancel': 'ביטול',
    'Thank you for your feedback!': 'תודה על המשוב!',
    'Thanks for your feedback!': 'תודה על המשוב!',
    'Thank you for your feedback': 'תודה על המשוב',
    'Thanks for your feedback': 'תודה על המשוב'
  };
  var ATTRS = ['placeholder', 'aria-label', 'title'];

  function fix(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue.trim();
      if (T[t] && !n.parentElement.closest('pre,code')) {
        n.nodeValue = n.nodeValue.replace(t, T[t]);
      }
    }
    var els = (root.querySelectorAll ? root : document).querySelectorAll('[placeholder],[aria-label],[title]');
    for (var i = 0; i < els.length; i++) {
      for (var j = 0; j < ATTRS.length; j++) {
        var v = els[i].getAttribute(ATTRS[j]);
        if (v && T[v]) els[i].setAttribute(ATTRS[j], T[v]);
      }
    }
  }

  var queued = false;
  function run() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; fix(document.body); }, 0);
  }

  function start() {
    run();
    new MutationObserver(run).observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
