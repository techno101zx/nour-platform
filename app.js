/* منصة نور التعليمية — نسخة ويب ثابتة (من غير سيرفر)
   كل البيانات بتتخزن في المتصفح (localStorage). مفيش حسابات حقيقية ولا أمان حقيقي:
   دي نسخة تجريبية للعرض. */
(function () {
  'use strict';

  var KEY = 'nour-platform-v1';
  var DEMO_PASSWORD = '123456';
  var DB = null;
  var flashes = [];

  /* ------------------------------------------------------------ تخزين */

  function emptyDB() {
    return {
      version: 1,
      seq: {},
      session: { uid: null },
      users: [], courses: [], lessons: [], enrollments: [],
      exams: [], questions: [], options: [], attempts: [], answers: []
    };
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(DB));
    } catch (e) {
      flash('مش قادر أحفظ البيانات في المتصفح. ممكن تكون المساحة مليانة.', 'error');
    }
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.version === 1 && Array.isArray(parsed.users)) {
          DB = parsed;
          return;
        }
      }
    } catch (e) { /* بيانات تالفة: نبدأ من جديد */ }
    DB = emptyDB();
    seed();
    save();
  }

  function nextId(table) {
    DB.seq[table] = (DB.seq[table] || 0) + 1;
    return DB.seq[table];
  }

  function resetAll() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    load();
  }

  /* ------------------------------------------------------------ تجزئة كلمة السر
     (مش تشفير حقيقي — دي نسخة تجريبية في المتصفح) */
  function hashPassword(pw) {
    var h = 0x811c9dc5;
    for (var i = 0; i < pw.length; i++) {
      h ^= pw.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return 'v1$' + h.toString(16);
  }

  /* ------------------------------------------------------------ بيانات تجريبية */

  var VIDEOS = {
    intro: 'Do34NKMq80c',
    setup: 'wZzEfpCC8KQ',
    variables: '1gpP6K14J4s',
    conditions: 'zbfAcOeP-LI',
    loops: '2vbnzOCjWbg',
    jumlah: 'yd6Cz_TVZ1M',
    mubtada: 'xkp7wYWg8qM',
    kana: '2U1N6bTsT1I'
  };

  function seed() {
    var t1 = addUser('أ. محمد عبد الرحمن', 'mohamed@nour.demo', 'teacher');
    var t2 = addUser('أ. سارة إبراهيم', 'sara@nour.demo', 'teacher');
    var s1 = addUser('يوسف أحمد', 'youssef@nour.demo', 'student');
    var s2 = addUser('منّة الله حسن', 'manna@nour.demo', 'student');

    var py = addCourse(t1,
      'أساسيات البرمجة بـ Python (بايثون) للمبتدئين',
      'كورس بسيط خطوة بخطوة من الصفر. مش محتاج أي خلفية في البرمجة، هتفهم يعني إيه كود، ' +
      'وتكتب أول برنامج ليك بنفسك، وتفهم المتغيرات والشروط والحلقات بأمثلة سهلة. ' +
      'الكورس بالعربي وبيشرح Python (بايثون) من أول سطر كود.',
      'برمجة');

    addLesson(py, 'مقدمة: يعني إيه برمجة؟', VIDEOS.intro,
      'قبل ما نكتب أي كود، هنفهم إيه هي البرمجة، وإيه الفرق بين اللغة اللي بنكلم بيها ' +
      'واللغة اللي الكمبيوتر بيفهمها، وليه Python اختيار كويس لأول لغة تتعلمها.');
    addLesson(py, 'تنزيل Python وتشغيل أول برنامج', VIDEOS.setup,
      'هننزّل Python على جهازك، ونتأكد إنه شغال، ونكتب أول سطر كود بيطبع رسالة على الشاشة: print("أهلاً بيك").');
    addLesson(py, 'المتغيرات وأنواع البيانات', VIDEOS.variables,
      'المتغير زي الصندوق بنحط فيه قيمة ونستخدمها بعدين. هنتعلم الأسماء الصح للمتغيرات، ' +
      'وأنواع البيانات الأساسية: نص، رقم صحيح، رقم عشري، وقيمة صح/غلط.');
    addLesson(py, 'الجمل الشرطية if و elif و else', VIDEOS.conditions,
      'إزاي نخلي البرنامج ياخد قرار؟ لو الدرجة أكبر من 50 يبقى ناجح، غير كده راسب. ' +
      'ده اللي بنعمله بـ if و elif و else.');
    addLesson(py, 'الحلقات التكرارية for و while', VIDEOS.loops,
      'بدل ما نكرر نفس السطر عشر مرات، بنستخدم حلقة. هنتعلم امتى نستخدم for وامتى while، ' +
      'وإزاي نوقف الحلقة.');

    var ar = addCourse(t2,
      'النحو العربي: الجملة الاسمية والجملة الفعلية',
      'شرح مبسط للنحو اللي بيتكرر في الامتحانات: إيه الفرق بين الجملة الاسمية والفعلية، ' +
      'وإزاي تعرب المبتدأ والخبر، وإيه اللي بيحصل لما تدخل كان وأخواتها على الجملة.',
      'لغة عربية');

    addLesson(ar, 'إيه هي الجملة الاسمية؟', VIDEOS.jumlah,
      'الجملة الاسمية هي اللي بتبدأ باسم، وبتتكون من ركنين أساسيين: المبتدأ والخبر. ' +
      'هنشوف أمثلة كتير من كلامنا اليومي.');
    addLesson(ar, 'المبتدأ والخبر وإعرابهما', VIDEOS.mubtada,
      'إزاي تعرف مين المبتدأ ومين الخبر في الجملة، وعلامات الرفع (الضمة، الواو، الألف)، ' +
      'وإزاي المبتدأ والخبر بيتطابقوا في النوع والعدد.');
    addLesson(ar, 'كان وأخواتها ببساطة', VIDEOS.kana,
      'لما تدخل (كان) على الجملة الاسمية بترفع المبتدأ واسمها، وبتبنصب الخبر ويبقى خبرها. ' +
      'هنشوف أمثلة ونطبق على جمل كاملة.');

    var pyExam = addExam(py, 'امتحان أساسيات Python',
      'امتحان قصير على أول 5 دروس. اختار إجابة واحدة صح لكل سؤال.', 50);
    addQuestion(pyExam, 'إيه الأمر اللي بيطبع نص على الشاشة في Python؟',
      ['print("مرحبا")', 'echo "مرحبا"', 'console.log("مرحبا")', 'printf("مرحبا")'], 0,
      'print هي الدالة المخصصة للطباعة في Python، وبنكتب النص بين علامتي تنصيص.');
    addQuestion(pyExam, 'عايز تخزن اسم المستخدم في متغير. إيه أحسن اسم من دول؟',
      ['user_name', '2name', 'user-name', 'class'], 0,
      'أسماء المتغيرات بتبدأ بحرف أو _ ، ومن غير مسافات أو شرطات، ومينفعش تكون كلمة محجوزة زي class.');
    addQuestion(pyExam, 'إيه ناتج 7 // 2 في Python؟',
      ['3', '3.5', '4', '1'], 0,
      'العلامة // بتقسم قسمة صحيحة وترمي الكسر، فالناتج 3. أما 7 / 2 بتساوي 3.5.');
    addQuestion(pyExam, 'عايز تنفّذ كود معين طالما شرط معين لسه صح. تستخدم إيه؟',
      ['while', 'if', 'def', 'import'], 0,
      'while بتكرر الكود طول ما الشرط صح. if بتنفذه مرة واحدة بس لو الشرط اتحقق.');

    var arExam = addExam(ar, 'امتحان الجملة الاسمية',
      '3 أسئلة اختيار من متعدد على المبتدأ والخبر وكان وأخواتها.', 50);
    addQuestion(arExam, 'في جملة «الطالبُ مجتهدٌ»، إيه إعراب كلمة «الطالبُ»؟',
      ['مبتدأ مرفوع', 'خبر مرفوع', 'فاعل مرفوع', 'مفعول به منصوب'], 0,
      '«الطالبُ» اسم وقع في أول الجملة مرفوعًا بالضمة، فهو مبتدأ، و«مجتهدٌ» خبره.');
    addQuestion(arExam, 'في جملة «كان الجوُّ جميلًا»، إيه اسم «كان»؟',
      ['الجوُّ', 'جميلًا', 'كان', 'مبتدأ'], 0,
      'كان بترفع الاسم وتنصب الخبر، فـ«الجوُّ» اسم كان مرفوع، و«جميلًا» خبرها منصوب.');
    addQuestion(arExam, 'إيه علامة رفع المبتدأ في جملة «المعلمان حاضرَان»؟',
      ['الألف', 'الواو', 'الضمة', 'الفتحة'], 0,
      'المثنى بيرتفع بالألف، فـ«المعلمان» مبتدأ مرفوع بالألف، و«حاضرَان» خبر مرفوع بالألف كذلك.');

    addEnrollment(py, s1);
    addEnrollment(py, s2);
    addEnrollment(ar, s2);

    seedAttempt(pyExam, s1, [0, 0, 1, 0]);
    seedAttempt(pyExam, s2, [0, 0, 0, 0]);
  }

  function nowISO() { return new Date().toISOString(); }

  function addUser(name, email, role) {
    var user = {
      id: nextId('users'), name: name, email: email.toLowerCase(),
      password: hashPassword(DEMO_PASSWORD), role: role, created_at: nowISO()
    };
    DB.users.push(user);
    return user.id;
  }

  function addCourse(teacherId, title, description, subject) {
    var course = {
      id: nextId('courses'), teacher_id: teacherId, title: title, description: description,
      subject: subject, is_published: 1, created_at: nowISO()
    };
    DB.courses.push(course);
    return course.id;
  }

  function addLesson(courseId, title, videoId, description) {
    var position = DB.lessons.filter(function (l) { return l.course_id === courseId; }).length + 1;
    var lesson = {
      id: nextId('lessons'), course_id: courseId, title: title, description: description,
      video_id: videoId, position: position, created_at: nowISO()
    };
    DB.lessons.push(lesson);
    return lesson.id;
  }

  function addExam(courseId, title, description, passPercent) {
    var exam = {
      id: nextId('exams'), course_id: courseId, title: title, description: description,
      pass_percent: passPercent, created_at: nowISO()
    };
    DB.exams.push(exam);
    return exam.id;
  }

  function addQuestion(examId, text, optionTexts, correctIndex, explanation) {
    var position = DB.questions.filter(function (q) { return q.exam_id === examId; }).length + 1;
    var question = {
      id: nextId('questions'), exam_id: examId, text: text,
      explanation: explanation || '', position: position
    };
    DB.questions.push(question);
    optionTexts.forEach(function (optionText, index) {
      DB.options.push({
        id: nextId('options'), question_id: question.id, text: optionText,
        is_correct: index === correctIndex ? 1 : 0, position: index + 1
      });
    });
    return question.id;
  }

  function addEnrollment(courseId, studentId) {
    if (DB.enrollments.some(function (e) { return e.course_id === courseId && e.student_id === studentId; })) return;
    DB.enrollments.push({ id: nextId('enrollments'), course_id: courseId, student_id: studentId, created_at: nowISO() });
  }

  function seedAttempt(examId, studentId, picks) {
    var questions = questionsOf(examId);
    var score = 0;
    var rows = [];
    questions.forEach(function (question, index) {
      var options = optionsOf(question.id);
      var pick = picks[index];
      var chosen = (pick !== undefined && options[pick]) ? options[pick] : null;
      var correct = chosen && chosen.is_correct ? 1 : 0;
      score += correct;
      rows.push({ question_id: question.id, option_id: chosen ? chosen.id : null, is_correct: correct });
    });
    var total = questions.length;
    var attempt = {
      id: nextId('attempts'), exam_id: examId, student_id: studentId, score: score,
      total: total, percent: total ? Math.round(score * 100 / total) : 0, created_at: nowISO()
    };
    DB.attempts.push(attempt);
    rows.forEach(function (row) {
      DB.answers.push({
        id: nextId('answers'), attempt_id: attempt.id, question_id: row.question_id,
        option_id: row.option_id, is_correct: row.is_correct
      });
    });
  }

  /* ------------------------------------------------------------ استعلامات */

  function currentUser() {
    if (!DB.session.uid) return null;
    return DB.users.filter(function (u) { return u.id === DB.session.uid; })[0] || null;
  }

  function userById(id) {
    return DB.users.filter(function (u) { return u.id === id; })[0] || null;
  }

  function courseById(id) {
    return DB.courses.filter(function (c) { return c.id === id; })[0] || null;
  }

  function lessonById(id) {
    return DB.lessons.filter(function (l) { return l.id === id; })[0] || null;
  }

  function examById(id) {
    return DB.exams.filter(function (e) { return e.id === id; })[0] || null;
  }

  function questionById(id) {
    return DB.questions.filter(function (q) { return q.id === id; })[0] || null;
  }

  function attemptById(id) {
    return DB.attempts.filter(function (a) { return a.id === id; })[0] || null;
  }

  function lessonsOf(courseId) {
    return DB.lessons
      .filter(function (l) { return l.course_id === courseId; })
      .sort(function (a, b) { return a.position - b.position || a.id - b.id; });
  }

  function examsOf(courseId) {
    return DB.exams.filter(function (e) { return e.course_id === courseId; })
      .sort(function (a, b) { return a.id - b.id; });
  }

  function questionsOf(examId) {
    return DB.questions
      .filter(function (q) { return q.exam_id === examId; })
      .sort(function (a, b) { return a.position - b.position || a.id - b.id; });
  }

  function optionsOf(questionId) {
    return DB.options
      .filter(function (o) { return o.question_id === questionId; })
      .sort(function (a, b) { return a.position - b.position || a.id - b.id; });
  }

  function enrolled(courseId, studentId) {
    return DB.enrollments.some(function (e) {
      return e.course_id === courseId && e.student_id === studentId;
    });
  }

  function studentsOf(courseId) {
    return DB.enrollments.filter(function (e) { return e.course_id === courseId; }).length;
  }

  function attemptsOf(examId) {
    return DB.attempts.filter(function (a) { return a.exam_id === examId; })
      .sort(function (a, b) { return (a.created_at < b.created_at ? 1 : -1) || b.id - a.id; });
  }

  function bestOf(examId, studentId) {
    var list = DB.attempts.filter(function (a) { return a.exam_id === examId && a.student_id === studentId; });
    if (!list.length) return null;
    return Math.max.apply(null, list.map(function (a) { return a.percent; }));
  }

  /* ------------------------------------------------------------ أدوات عرض */

  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function plural(count, one, few) {
    count = Number(count) || 0;
    var word = (count >= 2 && count <= 10) ? few : one;
    return count + ' ' + word;
  }

  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return esc(iso);
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() +
      ' - ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function flash(message, kind) {
    flashes.push({ message: message, kind: kind || 'info' });
  }

  function youtubeId(url) {
    if (!url) return '';
    url = String(url).trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(url)) return url;
    var patterns = [
      /(?:youtube\.com\/watch\?(?:[^#]*&)?v=)([A-Za-z0-9_-]{11})/,
      /(?:youtu\.be\/)([A-Za-z0-9_-]{11})/,
      /(?:youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
      /(?:youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
      /(?:youtube\.com\/live\/)([A-Za-z0-9_-]{11})/
    ];
    for (var i = 0; i < patterns.length; i++) {
      var match = url.match(patterns[i]);
      if (match) return match[1];
    }
    return '';
  }

  function icon(name, size) {
    size = size || 15;
    var paths = {
      play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
      users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/>' +
             '<path d="M16 5.6a3 3 0 0 1 0 5.8"/><path d="M17.6 14.9c1.7.7 2.9 2.2 2.9 4.6"/>',
      exam: '<path d="M7 3.5h6.5L18 8v12.5H7z"/><path d="M13.5 3.5V8H18"/><path d="M10 12.5h5"/><path d="M10 16h5"/>',
      teacher: '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5"/>',
      chart: '<path d="M4 19V6"/><path d="M4 19h16"/><path d="M8.5 19v-5"/><path d="M13 19v-9"/><path d="M17.5 19v-3"/>'
    };
    return '<svg class="icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' + (paths[name] || '') + '</svg>';
  }

  /* ------------------------------------------------------------ الهيدر والفوتر */

  function renderHeader() {
    var user = currentUser();
    var html = '<a class="brand" href="#/">' +
      '<span class="brand-mark">نور</span>' +
      '<span class="brand-text"><strong>منصة نور</strong><small>كورسات · دروس · امتحانات</small></span>' +
      '</a><nav class="nav"><a class="nav-home" href="#/">الكورسات</a>';

    if (user) {
      if (user.role === 'teacher') {
        html += '<a href="#/teacher">لوحة المدرس</a>' +
          '<a class="btn btn-sm btn-primary" href="#/course-new">إضافة كورس</a>';
      } else {
        html += '<a href="#/student">كورساتي</a>';
      }
      html += '<span class="nav-user">' + esc(user.name) + '</span>' +
        '<button class="btn btn-sm btn-ghost" type="button" data-action="logout">خروج</button>';
    } else {
      html += '<a href="#/login">تسجيل الدخول</a>' +
        '<a class="btn btn-sm btn-primary" href="#/signup">حساب جديد</a>';
    }

    html += '</nav>';
    document.getElementById('site-header').innerHTML = html;
  }

  function renderFooter() {
    document.getElementById('site-footer').innerHTML =
      'منصة نور التعليمية — نسخة تجريبية بتشتغل في المتصفح. ' +
      '<span class="footer-tech">البيانات محفوظة على الجهاز ده بس.</span> ' +
      '<button class="link-btn" type="button" data-action="reset">إعادة تعيين البيانات التجريبية</button>';
  }

  function flashesHtml() {
    if (!flashes.length) return '';
    var html = '<div class="flashes">';
    flashes.forEach(function (item) {
      html += '<div class="flash flash-' + esc(item.kind) + '">' + esc(item.message) + '</div>';
    });
    flashes = [];
    return html + '</div>';
  }

  function setPage(html) {
    document.getElementById('app').innerHTML = flashesHtml() + html;
    window.scrollTo(0, 0);
  }

  function courseCard(course) {
    var teacher = userById(course.teacher_id);
    return '<a class="card course-card" href="#/course/' + course.id + '">' +
      '<div class="course-cover"><span>' + esc(course.subject || 'كورس') + '</span></div>' +
      '<div class="course-body">' +
        '<h3>' + esc(course.title) + '</h3>' +
        '<p class="muted clamp-2">' + esc(course.description) + '</p>' +
        '<div class="meta-row small">' +
          '<span>' + icon('teacher') + ' ' + esc(teacher ? teacher.name : '') + '</span>' +
          '<span>' + icon('play') + ' ' + plural(lessonsOf(course.id).length, 'درس', 'دروس') + '</span>' +
          '<span>' + icon('users') + ' ' + plural(studentsOf(course.id), 'طالب', 'طلاب') + '</span>' +
        '</div>' +
      '</div></a>';
  }

  /* ------------------------------------------------------------ الصفحة الرئيسية */

  function viewHome(query) {
    var q = (query.q || '').trim().toLowerCase();
    var courses = DB.courses.filter(function (c) {
      if (!c.is_published) return false;
      if (!q) return true;
      var teacher = userById(c.teacher_id);
      var haystack = [c.title, c.description, c.subject, teacher ? teacher.name : ''].join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    }).sort(function (a, b) { return b.id - a.id; });

    var totalLessons = DB.lessons.length;
    var totalExams = DB.exams.length;
    var totalTeachers = DB.users.filter(function (u) { return u.role === 'teacher'; }).length;
    var published = DB.courses.filter(function (c) { return c.is_published; }).length;
    var user = currentUser();

    var heroActions = user
      ? (user.role === 'teacher'
          ? '<a class="btn btn-primary" href="#/teacher">لوحة المدرس</a>'
          : '<a class="btn btn-primary" href="#/student">كورساتي</a>')
      : '<a class="btn btn-primary" href="#/signup">اعمل حساب مجاني</a>' +
        '<a class="btn btn-ghost" href="#/login">عندي حساب بالفعل</a>';

    var html = '<section class="hero"><div class="hero-text">' +
      '<h1>تعلّم من مدرسين حقيقيين، في أي وقت</h1>' +
      '<p>كورسات فيديو، دروس مرتبة بالترتيب، وامتحانات بتتصحّح لوحدها في ثانية. كل حاجة بالعربي وفي مكان واحد.</p>' +
      '<div class="hero-actions">' + heroActions + '</div></div>' +
      '<div class="hero-stats">' +
        '<div><strong>' + published + '</strong><span>' + (published === 1 ? 'كورس' : 'كورسات') + '</span></div>' +
        '<div><strong>' + totalLessons + '</strong><span>' + (totalLessons === 1 ? 'درس' : 'دروس') + '</span></div>' +
        '<div><strong>' + totalExams + '</strong><span>' + (totalExams === 1 ? 'امتحان' : 'امتحانات') + '</span></div>' +
        '<div><strong>' + totalTeachers + '</strong><span>' + (totalTeachers === 1 ? 'مدرس' : 'مدرسين') + '</span></div>' +
      '</div></section>';

    html += '<section class="section-head"><h2>الكورسات المتاحة</h2>' +
      '<form class="search-form" data-form="search">' +
        '<input type="search" name="q" value="' + esc(query.q || '') + '" placeholder="دوّر على كورس أو مدرس..." aria-label="بحث">' +
        '<button class="btn btn-ghost" type="submit">بحث</button>' +
      '</form></section>';

    if (q) {
      html += '<p class="muted">نتايج البحث عن: <strong>' + esc(query.q) + '</strong> — ' +
        plural(courses.length, 'كورس', 'كورسات') + '</p>';
    }

    if (courses.length) {
      html += '<div class="grid">' + courses.map(courseCard).join('') + '</div>';
    } else {
      html += '<div class="panel empty"><p>مفيش كورسات مطابقة.</p>' +
        (q ? '<a class="btn btn-ghost" href="#/">اعرض كل الكورسات</a>' : '') + '</div>';
    }

    if (!user) {
      html += '<section class="panel cta"><div class="cta-text"><h2>انت مدرس؟</h2>' +
        '<p class="muted">اعمل حساب مدرس، ضيف كورس ودروس فيديو، واعمل امتحان اختيار من متعدد. ' +
        'الطلبة بيحلّوه والدرجات بتتحسب لوحدها.</p></div>' +
        '<a class="btn btn-primary" href="#/signup">افتح حساب مدرس</a></section>';
    }

    setPage(html);
  }

  /* ------------------------------------------------------------ حساب جديد */

  function viewSignup(form) {
    form = form || { name: '', email: '', role: 'student' };
    if (currentUser()) { go('#/'); return; }

    var html = '<div class="auth-wrap"><div class="panel auth-card">' +
      '<h1>اعمل حساب جديد</h1><p class="muted">اختار انت مدرس ولا طالب، وابدأ على طول.</p>' +
      '<form class="form" data-form="signup">' +
        '<label class="field"><span>الاسم</span>' +
          '<input type="text" name="name" value="' + esc(form.name) + '" required minlength="3" placeholder="اسمك الكامل"></label>' +
        '<label class="field"><span>البريد الإلكتروني</span>' +
          '<input type="email" name="email" value="' + esc(form.email) + '" required placeholder="example@mail.com"></label>' +
        '<label class="field"><span>كلمة السر</span>' +
          '<input type="password" name="password" required minlength="6" autocomplete="new-password" placeholder="6 حروف أو أرقام على الأقل"></label>' +
        '<fieldset class="role-choice"><legend>نوع الحساب</legend>' +
          '<label class="role-option"><input type="radio" name="role" value="student"' +
            (form.role !== 'teacher' ? ' checked' : '') + '><span><strong>طالب</strong>' +
            '<small>اشترك في الكورسات، اتفرج على الدروس، وحل الامتحانات.</small></span></label>' +
          '<label class="role-option"><input type="radio" name="role" value="teacher"' +
            (form.role === 'teacher' ? ' checked' : '') + '><span><strong>مدرس</strong>' +
            '<small>اعمل كورسات، ضيف دروس فيديو، واعمل امتحانات.</small></span></label>' +
        '</fieldset>' +
        '<button class="btn btn-primary btn-block" type="submit">إنشاء الحساب</button>' +
      '</form>' +
      '<p class="auth-alt">عندك حساب؟ <a href="#/login">سجّل دخول</a></p>' +
      '<div class="demo-box"><strong>حسابات تجريبية جاهزة</strong><ul>' +
        '<li>مدرس: <code>mohamed@nour.demo</code> / <code>123456</code></li>' +
        '<li>مدرس: <code>sara@nour.demo</code> / <code>123456</code></li>' +
        '<li>طالب: <code>youssef@nour.demo</code> / <code>123456</code></li>' +
        '<li>طالب: <code>manna@nour.demo</code> / <code>123456</code></li>' +
      '</ul></div>' +
      '</div></div>';
    setPage(html);
  }

  function viewLogin() {
    if (currentUser()) { go('#/'); return; }
    var html = '<div class="auth-wrap"><div class="panel auth-card">' +
      '<h1>تسجيل الدخول</h1><p class="muted">ادخل ببريدك وكلمة السر بتوعك.</p>' +
      '<form class="form" data-form="login">' +
        '<label class="field"><span>البريد الإلكتروني</span>' +
          '<input type="email" name="email" required autocomplete="email" placeholder="example@mail.com"></label>' +
        '<label class="field"><span>كلمة السر</span>' +
          '<input type="password" name="password" required autocomplete="current-password" placeholder="••••••"></label>' +
        '<button class="btn btn-primary btn-block" type="submit">دخول</button>' +
      '</form>' +
      '<p class="auth-alt">لسه معندكش حساب؟ <a href="#/signup">اعمل حساب جديد</a></p>' +
      '<div class="demo-box"><strong>حسابات تجريبية جاهزة</strong><ul>' +
        '<li>مدرس: <code>mohamed@nour.demo</code> / <code>123456</code></li>' +
        '<li>طالب: <code>youssef@nour.demo</code> / <code>123456</code></li>' +
      '</ul><p class="small muted" style="margin:8px 0 0">جرّب المدرس والطالب في نفس المتصفح عشان تشوف النتايج.</p></div>' +
      '</div></div>';
    setPage(html);
  }

  /* ------------------------------------------------------------ صفحة الكورس */

  function isOwner(course) {
    var user = currentUser();
    return !!(user && user.role === 'teacher' && course.teacher_id === user.id);
  }

  function viewCourse(courseId) {
    var course = courseById(courseId);
    var user = currentUser();
    if (!course) { notFound(); return; }

    var teacher = userById(course.teacher_id);
    var lessons = lessonsOf(course.id);
    var exams = examsOf(course.id);
    var owner = isOwner(course);
    var isEnrolled = !!(user && user.role === 'student' && enrolled(course.id, user.id));

    var html = '<nav class="breadcrumb"><a href="#/">الكورسات</a><span>/</span>' +
      '<span>' + esc(course.title) + '</span></nav>';

    html += '<section class="panel course-hero"><div class="course-hero-main">' +
      '<span class="pill">' + esc(course.subject || 'كورس') + '</span>' +
      '<h1>' + esc(course.title) + '</h1>' +
      '<p class="muted">' + icon('teacher') + ' المدرس: ' + esc(teacher ? teacher.name : '') + '</p>' +
      (course.description ? '<p class="description">' + esc(course.description) + '</p>' : '') +
      '<div class="meta-row">' +
        '<span>' + icon('play') + ' ' + plural(lessons.length, 'درس', 'دروس') + '</span>' +
        '<span>' + icon('users') + ' ' + plural(studentsOf(course.id), 'طالب', 'طلاب') + '</span>' +
        '<span>' + icon('exam') + ' ' + plural(exams.length, 'امتحان', 'امتحانات') + '</span>' +
      '</div></div>';

    html += '<div class="course-hero-actions">';
    if (owner) {
      html += '<a class="btn btn-primary" href="#/lesson-new/' + course.id + '">إضافة درس</a>' +
        '<a class="btn btn-ghost" href="#/course/' + course.id + '/edit">تعديل الكورس</a>' +
        '<a class="btn btn-ghost" href="#/exams/' + course.id + '">إدارة الامتحانات</a>' +
        '<form data-form="delete-course" data-id="' + course.id + '">' +
          '<button class="btn btn-danger" type="submit">حذف الكورس</button></form>';
    } else if (user && user.role === 'student') {
      if (isEnrolled) {
        html += '<span class="badge badge-success">✓ انت مسجّل في الكورس</span>';
        if (lessons.length) {
          html += '<a class="btn btn-primary" href="#/lesson/' + lessons[0].id + '">ابدأ من أول درس</a>';
        }
      } else {
        html += '<form data-form="enroll" data-id="' + course.id + '">' +
          '<button class="btn btn-primary" type="submit">سجّل في الكورس</button></form>' +
          '<span class="muted small">التسجيل مجاني ومفتوح.</span>';
      }
    } else if (!user) {
      html += '<a class="btn btn-primary" href="#/login">سجّل دخول عشان تنضم</a>';
    }
    html += '</div></section>';

    html += '<div class="two-col"><section class="panel"><div class="panel-head"><h2>الدروس</h2>' +
      (owner ? '<a class="btn btn-sm btn-ghost" href="#/lesson-new/' + course.id + '">إضافة درس</a>' : '') +
      '</div>';

    if (lessons.length) {
      html += '<ol class="lesson-list">';
      lessons.forEach(function (lesson, index) {
        html += '<li class="lesson-row"><span class="lesson-num">' + (index + 1) + '</span>' +
          '<div class="lesson-info"><a class="lesson-title" href="#/lesson/' + lesson.id + '">' +
          esc(lesson.title) + '</a>' +
          (lesson.description ? '<p class="muted small clamp-1">' + esc(lesson.description) + '</p>' : '') +
          '</div>';
        if (owner) {
          html += '<div class="lesson-tools">' +
            '<button class="icon-btn" type="button" data-action="lesson-move" data-id="' + lesson.id +
              '" data-dir="up" title="حرّك لأعلى"' + (index === 0 ? ' disabled' : '') + '>↑</button>' +
            '<button class="icon-btn" type="button" data-action="lesson-move" data-id="' + lesson.id +
              '" data-dir="down" title="حرّك لأسفل"' + (index === lessons.length - 1 ? ' disabled' : '') + '>↓</button>' +
            '<a class="icon-btn" href="#/lesson/' + lesson.id + '/edit" title="تعديل الدرس">✎</a>' +
            '<button class="icon-btn danger" type="button" data-action="lesson-delete" data-id="' + lesson.id +
              '" title="حذف الدرس">✕</button></div>';
        } else {
          html += '<a class="btn btn-sm btn-ghost" href="#/lesson/' + lesson.id + '">شاهد</a>';
        }
        html += '</li>';
      });
      html += '</ol>';
    } else {
      html += '<p class="muted">لسه مفيش دروس في الكورس ده.</p>';
    }
    html += '</section>';

    html += '<section class="panel"><div class="panel-head"><h2>الامتحانات</h2>' +
      (owner ? '<a class="btn btn-sm btn-ghost" href="#/exams/' + course.id + '">إدارة</a>' : '') +
      '</div>';

    if (exams.length) {
      exams.forEach(function (exam) {
        var questionCount = questionsOf(exam.id).length;
        var best = (user && user.role === 'student') ? bestOf(exam.id, user.id) : null;
        html += '<div class="exam-card"><div><h3>' + esc(exam.title) + '</h3>' +
          (exam.description ? '<p class="muted small">' + esc(exam.description) + '</p>' : '') +
          '<span class="meta-chip">' + plural(questionCount, 'سؤال', 'أسئلة') +
          ' · النجاح من ' + exam.pass_percent + '%</span></div><div class="exam-actions">';
        if (owner) {
          html += '<a class="btn btn-sm btn-ghost" href="#/exam-edit/' + exam.id + '">تعديل الأسئلة</a>' +
            '<a class="btn btn-sm btn-ghost" href="#/results/' + exam.id + '">نتايج الطلبة</a>';
        } else if (user && user.role === 'student') {
          if (!questionCount) {
            html += '<span class="muted small">لسه مفيش أسئلة</span>';
          } else if (isEnrolled) {
            if (best !== null) {
              html += '<span class="badge ' + (best >= exam.pass_percent ? 'badge-success' : 'badge-warn') +
                '">أفضل نتيجة: ' + best + '%</span>';
            }
            html += '<a class="btn btn-sm btn-primary" href="#/exam/' + exam.id + '">' +
              (best !== null ? 'أعد الامتحان' : 'ابدأ الامتحان') + '</a>';
          } else {
            html += '<span class="muted small">سجّل في الكورس عشان تدخل الامتحان</span>';
          }
        }
        html += '</div></div>';
      });
    } else {
      html += '<p class="muted">لسه مفيش امتحانات في الكورس ده.</p>';
    }
    html += '</section></div>';

    setPage(html);
  }

  /* ------------------------------------------------------------ صفحة الدرس */

  function viewLesson(lessonId) {
    var user = currentUser();
    var lesson = lessonById(lessonId);
    if (!lesson) { notFound(); return; }
    var course = courseById(lesson.course_id);
    if (!course) { notFound(); return; }

    if (!user) {
      flash('لازم تسجّل دخول الأول.', 'info');
      go('#/login');
      return;
    }

    var owner = isOwner(course);
    if (!owner && !(user.role === 'student' && enrolled(course.id, user.id))) {
      flash('الدروس متاحة لطلبة الكورس بس. سجّل في الكورس الأول.', 'info');
      go('#/course/' + course.id);
      return;
    }

    var lessons = lessonsOf(course.id);
    var index = lessons.findIndex(function (item) { return item.id === lesson.id; });
    var prev = index > 0 ? lessons[index - 1] : null;
    var next = index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;

    var html = '<nav class="breadcrumb"><a href="#/">الكورسات</a><span>/</span>' +
      '<a href="#/course/' + course.id + '">' + esc(course.title) + '</a><span>/</span>' +
      '<span>' + esc(lesson.title) + '</span></nav>';

    html += '<div class="lesson-layout"><div class="lesson-main">';

    html += '<div class="video-wrap">' + (lesson.video_id
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(lesson.video_id) + '" title="' +
        esc(lesson.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; ' +
        'gyroscope; picture-in-picture" allowfullscreen></iframe>'
      : '<div class="video-empty">الفيديو مش مضاف للدرس ده.</div>') + '</div>';

    html += '<div class="panel"><h1>' + esc(lesson.title) + '</h1>' +
      '<p class="muted small">الدرس ' + (index + 1) + ' في كورس ' + esc(course.title) + '</p>' +
      (lesson.description ? '<p class="description">' + esc(lesson.description) + '</p>' : '');

    if (owner) {
      html += '<div class="meta-row">' +
        '<a class="btn btn-sm btn-ghost" href="#/lesson/' + lesson.id + '/edit">تعديل الدرس</a>' +
        '<button class="btn btn-sm btn-danger" type="button" data-action="lesson-delete" data-id="' +
        lesson.id + '">حذف الدرس</button></div>';
    }

    html += '<div class="lesson-nav">';
    html += prev
      ? '<a class="btn btn-ghost" href="#/lesson/' + prev.id + '">→ الدرس السابق</a>' : '<span></span>';
    html += next
      ? '<a class="btn btn-primary" href="#/lesson/' + next.id + '">الدرس التالي ←</a>' : '';
    html += '</div></div></div>';

    html += '<aside class="lesson-side"><div class="panel"><h2>دروس الكورس</h2><ol class="lesson-list compact">';
    lessons.forEach(function (item, i) {
      html += '<li class="lesson-row' + (item.id === lesson.id ? ' current' : '') + '">' +
        '<span class="lesson-num">' + (i + 1) + '</span>' +
        '<a class="lesson-title" href="#/lesson/' + item.id + '">' + esc(item.title) + '</a></li>';
    });
    html += '</ol><a class="btn btn-ghost btn-block" href="#/course/' + course.id + '">رجوع للكورس</a>' +
      '</div></aside></div>';

    setPage(html);
  }

  /* ------------------------------------------------------------ حل الامتحان */

  function viewExam(examId) {
    var user = currentUser();
    if (!user) { flash('لازم تسجّل دخول الأول.', 'info'); go('#/login'); return; }
    var exam = examById(examId);
    if (!exam) { notFound(); return; }
    if (user.role !== 'student') { flash('الامتحانات دي للطلبة.', 'info'); go('#/course/' + exam.course_id); return; }
    if (!enrolled(exam.course_id, user.id)) {
      flash('لازم تسجّل في الكورس الأول عشان تدخل الامتحان.', 'info');
      go('#/course/' + exam.course_id);
      return;
    }

    var course = courseById(exam.course_id);
    var questions = questionsOf(exam.id);
    var best = bestOf(exam.id, user.id);

    var html = '<nav class="breadcrumb"><a href="#/">الكورسات</a><span>/</span>' +
      '<a href="#/course/' + course.id + '">' + esc(course.title) + '</a><span>/</span>' +
      '<span>' + esc(exam.title) + '</span></nav>';

    html += '<section class="panel exam-head"><div><h1>' + esc(exam.title) + '</h1>' +
      (exam.description ? '<p class="muted">' + esc(exam.description) + '</p>' : '') +
      '<div class="meta-row"><span>' + plural(questions.length, 'سؤال', 'أسئلة') + '</span>' +
      '<span>النجاح من ' + exam.pass_percent + '%</span>' +
      (best !== null ? '<span>أفضل نتيجة سابقة: ' + best + '%</span>' : '') +
      '</div></div></section>';

    if (!questions.length) {
      html += '<div class="panel empty"><p>الامتحان ده لسه مفيهوش أسئلة. استنى المدرس يضيفها.</p>' +
        '<a class="btn btn-ghost" href="#/course/' + course.id + '">رجوع للكورس</a></div>';
      setPage(html);
      return;
    }

    html += '<form class="exam-form" data-form="submit-exam" data-id="' + exam.id + '">';
    questions.forEach(function (question, index) {
      html += '<fieldset class="panel question"><legend class="question-legend">سؤال ' + (index + 1) + '</legend>' +
        '<p class="question-text">' + esc(question.text) + '</p><div class="options">';
      optionsOf(question.id).forEach(function (option) {
        html += '<label class="option"><input type="radio" name="q' + question.id + '" value="' + option.id +
          '" required><span>' + esc(option.text) + '</span></label>';
      });
      html += '</div></fieldset>';
    });
    html += '<div class="panel submit-bar"><p class="muted small">راجع إجاباتك قبل التسليم — ' +
      'التصحيح بيحصل فورًا بعد التسليم.</p>' +
      '<button class="btn btn-primary" type="submit">سلّم الامتحان</button></div></form>';

    setPage(html);
  }

  function gradeExam(exam, answers) {
    var questions = questionsOf(exam.id);
    var score = 0;
    var unanswered = 0;
    var rows = [];
    questions.forEach(function (question) {
      var raw = answers['q' + question.id];
      var chosen = raw ? optionsOf(question.id).filter(function (o) { return String(o.id) === String(raw); })[0] : null;
      if (!chosen) unanswered++;
      var correct = chosen && chosen.is_correct ? 1 : 0;
      score += correct;
      rows.push({ question_id: question.id, option_id: chosen ? chosen.id : null, is_correct: correct });
    });

    var total = questions.length;
    var attempt = {
      id: nextId('attempts'), exam_id: exam.id, student_id: currentUser().id,
      score: score, total: total, percent: total ? Math.round(score * 100 / total) : 0,
      created_at: nowISO()
    };
    DB.attempts.push(attempt);
    rows.forEach(function (row) {
      DB.answers.push({
        id: nextId('answers'), attempt_id: attempt.id, question_id: row.question_id,
        option_id: row.option_id, is_correct: row.is_correct
      });
    });
    save();
    if (unanswered) flash('في ' + unanswered + ' سؤال ماسبتش إجابتهم، واتحسبوا غلط.', 'info');
    flash('تم تسليم الامتحان وتصحيحه فورًا.', 'success');
    go('#/attempt/' + attempt.id);
  }

  /* ------------------------------------------------------------ صفحة النتيجة */

  function viewAttempt(attemptId) {
    var user = currentUser();
    if (!user) { flash('لازم تسجّل دخول الأول.', 'info'); go('#/login'); return; }
    var attempt = attemptById(attemptId);
    if (!attempt) { notFound(); return; }
    var exam = examById(attempt.exam_id);
    var course = exam ? courseById(exam.course_id) : null;
    if (!exam || !course) { notFound(); return; }

    var isOwnerAttempt = user.id === attempt.student_id;
    var isCourseTeacher = user.role === 'teacher' && course.teacher_id === user.id;
    if (!isOwnerAttempt && !isCourseTeacher) {
      flash('النتيجة دي مش متاحة لحسابك.', 'error');
      go('#/');
      return;
    }

    var passed = attempt.percent >= exam.pass_percent;
    var student = userById(attempt.student_id);

    var html = '<nav class="breadcrumb"><a href="#/">الكورسات</a><span>/</span>' +
      '<a href="#/course/' + course.id + '">' + esc(course.title) + '</a><span>/</span>' +
      '<span>نتيجة الامتحان</span></nav>';

    html += '<section class="panel result-head ' + (passed ? 'pass' : 'fail') + '">' +
      '<div class="score-circle"><strong>' + attempt.percent + '%</strong>' +
      '<span>' + attempt.score + ' من ' + attempt.total + '</span></div>' +
      '<div class="result-body"><h1>' + esc(exam.title) + '</h1>' +
      '<p class="muted">' + esc(course.title) + ' — الطالب: ' + esc(student ? student.name : '') + '</p>' +
      '<p class="result-line">' + (passed
        ? '<span class="badge badge-success">ناجح ✓</span>'
        : '<span class="badge badge-warn">محتاج تحاول تاني</span>') +
      '<span class="muted small">درجة النجاح ' + exam.pass_percent + '%</span></p>' +
      '<p class="muted small">تاريخ التسليم: ' + fmtDate(attempt.created_at) + '</p>' +
      '<div class="meta-row"><a class="btn btn-primary" href="#/exam/' + exam.id + '">أعد الامتحان</a>' +
      '<a class="btn btn-ghost" href="#/course/' + course.id + '">رجوع للكورس</a></div></div></section>';

    html += '<section class="panel"><h2>مراجعة الإجابات</h2>';
    questionsOf(exam.id).forEach(function (question, index) {
      var answer = DB.answers.filter(function (a) {
        return a.attempt_id === attempt.id && a.question_id === question.id;
      })[0];
      html += '<div class="review-item"><p class="question-text">سؤال ' + (index + 1) + ': ' +
        esc(question.text) + '</p><ul class="review-options">';
      optionsOf(question.id).forEach(function (option) {
        var chosen = answer && String(answer.option_id) === String(option.id);
        var cls = option.is_correct ? ' correct' : (chosen ? ' wrong' : '');
        var mark = option.is_correct ? '✓' : (chosen ? '✗' : '·');
        html += '<li class="review-option' + cls + '"><span class="mark">' + mark + '</span>' +
          '<span class="option-text">' + esc(option.text) + '</span>' +
          (chosen ? '<em class="your-answer">إجابتك</em>' : '') + '</li>';
      });
      html += '</ul>';
      if (question.explanation) {
        html += '<p class="explanation"><strong>توضيح:</strong> ' + esc(question.explanation) + '</p>';
      }
      html += '</div>';
    });
    html += '</section>';

    setPage(html);
  }

  /* ------------------------------------------------------------ لوحة الطالب */

  function viewStudent() {
    var user = currentUser();
    if (!user) { flash('لازم تسجّل دخول الأول.', 'info'); go('#/login'); return; }
    if (user.role !== 'student') { go('#/teacher'); return; }

    var myCourses = DB.enrollments
      .filter(function (e) { return e.student_id === user.id; })
      .map(function (e) { return courseById(e.course_id); })
      .filter(Boolean);

    var myExams = [];
    myCourses.forEach(function (course) {
      examsOf(course.id).forEach(function (exam) { myExams.push(exam); });
    });

    var html = '<section class="page-head"><div><h1>أهلاً يا ' + esc(user.name) + '</h1>' +
      '<p class="muted">الكورسات اللي انت مسجل فيها، والامتحانات اللي مستنياك.</p></div>' +
      '<a class="btn btn-ghost" href="#/">اتفرج على كورسات تانية</a></section>';

    html += '<h2 class="section-title">كورساتي</h2>';
    if (myCourses.length) {
      html += '<div class="grid">' + myCourses.map(courseCard).join('') + '</div>';
    } else {
      html += '<div class="panel empty"><p>انت مش مسجل في أي كورس لسه.</p>' +
        '<a class="btn btn-primary" href="#/">اتفرج على الكورسات</a></div>';
    }

    html += '<h2 class="section-title">امتحاناتي</h2>';
    if (myExams.length) {
      html += '<div class="panel">';
      myExams.forEach(function (exam) {
        var count = questionsOf(exam.id).length;
        var best = bestOf(exam.id, user.id);
        var tries = DB.attempts.filter(function (a) {
          return a.exam_id === exam.id && a.student_id === user.id;
        }).length;
        var course = courseById(exam.course_id);
        html += '<div class="exam-card"><div><h3>' + esc(exam.title) + '</h3>' +
          '<p class="muted small">' + esc(course ? course.title : '') + '</p>' +
          '<span class="meta-chip">' + plural(count, 'سؤال', 'أسئلة') +
          ' · النجاح من ' + exam.pass_percent + '%</span></div><div class="exam-actions">';
        if (tries && best !== null) {
          html += '<span class="badge ' + (best >= exam.pass_percent ? 'badge-success' : 'badge-warn') +
            '">أفضل نتيجة: ' + best + '%</span>';
        }
        html += count
          ? '<a class="btn btn-sm btn-primary" href="#/exam/' + exam.id + '">' +
            (tries ? 'أعد الامتحان' : 'ابدأ الامتحان') + '</a>'
          : '<span class="muted small">لسه مفيش أسئلة</span>';
        html += '</div></div>';
      });
      html += '</div>';
    } else {
      html += '<div class="panel empty"><p>مفيش امتحانات متاحة ليك دلوقتي.</p></div>';
    }

    setPage(html);
  }

  /* ------------------------------------------------------------ لوحة المدرس */

  function viewTeacher() {
    var user = currentUser();
    if (!user) { flash('لازم تسجّل دخول الأول.', 'info'); go('#/login'); return; }
    if (user.role !== 'teacher') { go('#/student'); return; }

    var courses = DB.courses.filter(function (c) { return c.teacher_id === user.id; })
      .sort(function (a, b) { return b.id - a.id; });

    var totals = { courses: courses.length, lessons: 0, students: 0, attempts: 0 };
    courses.forEach(function (course) {
      totals.lessons += lessonsOf(course.id).length;
      totals.students += studentsOf(course.id);
      examsOf(course.id).forEach(function (exam) { totals.attempts += attemptsOf(exam.id).length; });
    });

    var html = '<section class="page-head"><div><h1>أهلاً يا ' + esc(user.name) + '</h1>' +
      '<p class="muted">من هنا بتعمل كورساتك، دروسك، وامتحاناتك.</p></div>' +
      '<a class="btn btn-primary" href="#/course-new">إضافة كورس</a></section>';

    html += '<div class="stat-grid">' +
      '<div class="stat"><strong>' + totals.courses + '</strong><span>' +
        (totals.courses === 1 ? 'كورس' : 'كورسات') + '</span></div>' +
      '<div class="stat"><strong>' + totals.lessons + '</strong><span>' +
        (totals.lessons === 1 ? 'درس' : 'دروس') + '</span></div>' +
      '<div class="stat"><strong>' + totals.students + '</strong><span>طالب مسجّل</span></div>' +
      '<div class="stat"><strong>' + totals.attempts + '</strong><span>' +
        (totals.attempts === 1 ? 'محاولة' : 'محاولات') + '</span></div></div>';

    if (!courses.length) {
      html += '<div class="panel empty"><p>لسه معندكش كورسات.</p>' +
        '<a class="btn btn-primary" href="#/course-new">اعمل أول كورس</a></div>';
      setPage(html);
      return;
    }

    html += '<div class="course-manage-list">';
    courses.forEach(function (course) {
      var exams = examsOf(course.id);
      var attempts = 0;
      exams.forEach(function (exam) { attempts += attemptsOf(exam.id).length; });
      html += '<div class="panel manage-row"><div class="manage-main">' +
        '<div class="meta-row small"><span class="pill">' + esc(course.subject || 'كورس') + '</span>' +
        (course.is_published ? '' : '<span class="badge badge-warn">مخفي</span>') + '</div>' +
        '<h3><a href="#/course/' + course.id + '">' + esc(course.title) + '</a></h3>' +
        (course.description ? '<p class="muted small clamp-2">' + esc(course.description) + '</p>' : '') +
        '<div class="meta-row small">' +
          '<span>' + icon('play') + ' ' + plural(lessonsOf(course.id).length, 'درس', 'دروس') + '</span>' +
          '<span>' + icon('users') + ' ' + plural(studentsOf(course.id), 'طالب', 'طلاب') + '</span>' +
          '<span>' + icon('exam') + ' ' + plural(exams.length, 'امتحان', 'امتحانات') + '</span>' +
          '<span>' + icon('chart') + ' ' + plural(attempts, 'محاولة', 'محاولات') + '</span>' +
        '</div></div>' +
        '<div class="manage-actions">' +
          '<a class="btn btn-sm btn-ghost" href="#/course/' + course.id + '">فتح</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/lesson-new/' + course.id + '">إضافة درس</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/exams/' + course.id + '">الامتحانات</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/course/' + course.id + '/edit">تعديل</a>' +
          '<button class="btn btn-sm btn-danger" type="button" data-action="course-delete" data-id="' +
            course.id + '">حذف</button>' +
        '</div></div>';
    });
    html += '</div>';

    setPage(html);
  }

  /* ------------------------------------------------------------ فورم الكورس */

  function viewCourseForm(courseId) {
    var user = currentUser();
    if (!user || user.role !== 'teacher') { flash('الصفحة دي للمدرسين.', 'info'); go('#/login'); return; }

    var course = courseId ? courseById(courseId) : null;
    if (courseId && !course) { notFound(); return; }
    if (course && course.teacher_id !== user.id) { flash('الكورس ده مش بتاعك.', 'error'); go('#/teacher'); return; }

    var form = { title: course ? course.title : '', description: course ? course.description : '',
      subject: course ? course.subject : '', is_published: course ? !!course.is_published : true };

    var html = '<nav class="breadcrumb"><a href="#/teacher">لوحة المدرس</a><span>/</span>' +
      '<span>' + (course ? 'تعديل كورس' : 'كورس جديد') + '</span></nav>' +
      '<div class="panel form-panel"><h1>' + (course ? 'تعديل الكورس' : 'كورس جديد') + '</h1>' +
      '<p class="muted">اسم واضح ووصف بسيط بيخلّي الطلبة يعرفوا الكورس بيتكلم عن إيه.</p>' +
      '<form class="form" data-form="course-save" data-id="' + (course ? course.id : '') + '">' +
        '<label class="field"><span>اسم الكورس *</span>' +
          '<input type="text" name="title" value="' + esc(form.title) + '" required minlength="4" ' +
          'placeholder="مثال: أساسيات البرمجة بـ Python"></label>' +
        '<label class="field"><span>المادة / التصنيف</span>' +
          '<input type="text" name="subject" value="' + esc(form.subject) + '" ' +
          'placeholder="مثال: برمجة، لغة عربية، رياضة"></label>' +
        '<label class="field"><span>وصف الكورس</span>' +
          '<textarea name="description" rows="5" placeholder="اكتب للطالب هيتعلم إيه، ومحتاج يكون عارف إيه قبل ما يبدأ.">' +
          esc(form.description) + '</textarea></label>' +
        '<label class="check"><input type="checkbox" name="is_published"' +
          (form.is_published ? ' checked' : '') + '><span>الكورس ظاهر للطلبة في الصفحة الرئيسية</span></label>' +
        '<div class="form-actions"><button class="btn btn-primary" type="submit">' +
          (course ? 'حفظ التعديلات' : 'إنشاء الكورس') + '</button>' +
          '<a class="btn btn-ghost" href="' + (course ? '#/course/' + course.id : '#/teacher') + '">إلغاء</a>' +
        '</div></form></div>';

    setPage(html);
  }

  /* ------------------------------------------------------------ فورم الدرس */

  function viewLessonForm(lessonId, courseId) {
    var user = currentUser();
    if (!user || user.role !== 'teacher') { flash('الصفحة دي للمدرسين.', 'info'); go('#/login'); return; }

    var lesson = lessonId ? lessonById(lessonId) : null;
    if (lessonId && !lesson) { notFound(); return; }
    if (lesson) courseId = lesson.course_id;
    var course = courseById(courseId);
    if (!course) { notFound(); return; }
    if (course.teacher_id !== user.id) { flash('الكورس ده مش بتاعك.', 'error'); go('#/teacher'); return; }

    var form = {
      title: lesson ? lesson.title : '',
      description: lesson ? lesson.description : '',
      video_url: lesson ? 'https://www.youtube.com/watch?v=' + lesson.video_id : ''
    };

    var html = '<nav class="breadcrumb"><a href="#/teacher">لوحة المدرس</a><span>/</span>' +
      '<a href="#/course/' + course.id + '">' + esc(course.title) + '</a><span>/</span>' +
      '<span>' + (lesson ? 'تعديل درس' : 'درس جديد') + '</span></nav>' +
      '<div class="panel form-panel"><h1>' + (lesson ? 'تعديل الدرس' : 'إضافة درس جديد') + '</h1>' +
      '<p class="muted">الفيديو بيتحوّل تلقائيًا لمشغّل يوتيوب مدمج جوه الصفحة.</p>' +
      '<form class="form" data-form="lesson-save" data-id="' + (lesson ? lesson.id : '') +
        '" data-course="' + course.id + '">' +
        '<label class="field"><span>عنوان الدرس *</span>' +
          '<input type="text" name="title" value="' + esc(form.title) + '" required minlength="3" ' +
          'placeholder="مثال: المتغيرات وأنواع البيانات"></label>' +
        '<label class="field"><span>لينك فيديو يوتيوب *</span>' +
          '<input type="text" name="video_url" value="' + esc(form.video_url) + '" required ' +
          'placeholder="https://www.youtube.com/watch?v=xxxxxxxxxxx">' +
          '<small class="hint">بيشتغل مع watch?v= و youtu.be و shorts و embed.</small></label>' +
        '<label class="field"><span>وصف الدرس</span>' +
          '<textarea name="description" rows="5" placeholder="اكتب ملخص قصير: الدرس بيشرح إيه، وإيه اللي الطالب هيعمله بعد ما يشوفه.">' +
          esc(form.description) + '</textarea></label>' +
        '<div class="form-actions"><button class="btn btn-primary" type="submit">' +
          (lesson ? 'حفظ التعديلات' : 'إضافة الدرس') + '</button>' +
          '<a class="btn btn-ghost" href="#/course/' + course.id + '">إلغاء</a></div>' +
      '</form></div>';

    setPage(html);
  }

  /* ------------------------------------------------------------ امتحانات الكورس */

  function viewExams(courseId) {
    var user = currentUser();
    if (!user || user.role !== 'teacher') { flash('الصفحة دي للمدرسين.', 'info'); go('#/login'); return; }
    var course = courseById(courseId);
    if (!course) { notFound(); return; }
    if (course.teacher_id !== user.id) { flash('الكورس ده مش بتاعك.', 'error'); go('#/teacher'); return; }

    var exams = examsOf(course.id);

    var html = '<nav class="breadcrumb"><a href="#/teacher">لوحة المدرس</a><span>/</span>' +
      '<a href="#/course/' + course.id + '">' + esc(course.title) + '</a><span>/</span>' +
      '<span>الامتحانات</span></nav>';

    html += '<section class="panel form-panel"><h1>امتحان جديد</h1>' +
      '<p class="muted">الامتحان بيبقى اختيار من متعدد، وبيتصحّح تلقائيًا بعد التسليم.</p>' +
      '<form class="form" data-form="exam-save" data-course="' + course.id + '">' +
        '<label class="field"><span>اسم الامتحان *</span>' +
          '<input type="text" name="title" required minlength="3" placeholder="مثال: امتحان الوحدة الأولى"></label>' +
        '<label class="field"><span>وصف قصير</span>' +
          '<textarea name="description" rows="3" placeholder="الامتحان ده بيغطي إيه؟"></textarea></label>' +
        '<label class="field field-narrow"><span>درجة النجاح (%)</span>' +
          '<input type="number" name="pass_percent" value="50" min="0" max="100"></label>' +
        '<div class="form-actions"><button class="btn btn-primary" type="submit">إنشاء الامتحان</button></div>' +
      '</form></section>';

    html += '<section class="panel"><h2>امتحانات الكورس</h2>';
    if (exams.length) {
      exams.forEach(function (exam) {
        html += '<div class="exam-card"><div><h3>' + esc(exam.title) + '</h3>' +
          (exam.description ? '<p class="muted small">' + esc(exam.description) + '</p>' : '') +
          '<span class="meta-chip">' + plural(questionsOf(exam.id).length, 'سؤال', 'أسئلة') +
          ' · النجاح من ' + exam.pass_percent + '% · ' +
          plural(attemptsOf(exam.id).length, 'محاولة', 'محاولات') + '</span></div>' +
          '<div class="exam-actions">' +
          '<a class="btn btn-sm btn-primary" href="#/exam-edit/' + exam.id + '">الأسئلة والإعدادات</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/results/' + exam.id + '">النتايج</a></div></div>';
      });
    } else {
      html += '<p class="muted">لسه مفيش امتحانات في الكورس ده. اعمل واحد من الفورم اللي فوق.</p>';
    }
    html += '</section>';

    setPage(html);
  }

  /* ------------------------------------------------------------ تعديل الامتحان */

  function viewExamEdit(examId) {
    var user = currentUser();
    if (!user || user.role !== 'teacher') { flash('الصفحة دي للمدرسين.', 'info'); go('#/login'); return; }
    var exam = examById(examId);
    if (!exam) { notFound(); return; }
    var course = courseById(exam.course_id);
    if (!course || course.teacher_id !== user.id) { flash('الامتحان ده مش بتاعك.', 'error'); go('#/teacher'); return; }

    var questions = questionsOf(exam.id);
    var attempts = attemptsOf(exam.id).length;

    var html = '<nav class="breadcrumb"><a href="#/teacher">لوحة المدرس</a><span>/</span>' +
      '<a href="#/course/' + course.id + '">' + esc(course.title) + '</a><span>/</span>' +
      '<a href="#/exams/' + course.id + '">الامتحانات</a><span>/</span>' +
      '<span>' + esc(exam.title) + '</span></nav>';

    html += '<section class="panel form-panel"><div class="panel-head"><h1>' + esc(exam.title) + '</h1>' +
      '<a class="btn btn-sm btn-ghost" href="#/results/' + exam.id + '">نتايج الطلبة (' +
      plural(attempts, 'محاولة', 'محاولات') + ')</a></div>' +
      '<p class="muted">' + plural(questions.length, 'سؤال', 'أسئلة') +
      ' · النجاح من ' + exam.pass_percent + '%</p>' +
      '<form class="form" data-form="exam-settings" data-id="' + exam.id + '">' +
        '<label class="field"><span>اسم الامتحان</span>' +
          '<input type="text" name="title" value="' + esc(exam.title) + '" required minlength="3"></label>' +
        '<label class="field"><span>الوصف</span>' +
          '<textarea name="description" rows="2">' + esc(exam.description) + '</textarea></label>' +
        '<label class="field field-narrow"><span>درجة النجاح (%)</span>' +
          '<input type="number" name="pass_percent" value="' + exam.pass_percent + '" min="0" max="100"></label>' +
        '<div class="form-actions"><button class="btn btn-ghost" type="submit">حفظ الإعدادات</button></div>' +
      '</form></section>';

    html += '<section class="panel"><h2>الأسئلة</h2>';
    if (questions.length) {
      questions.forEach(function (question, index) {
        html += '<div class="review-item"><div class="panel-head">' +
          '<p class="question-text">سؤال ' + (index + 1) + ': ' + esc(question.text) + '</p>' +
          '<button class="btn btn-sm btn-danger" type="button" data-action="question-delete" data-id="' +
          question.id + '">حذف</button></div><ul class="review-options">';
        optionsOf(question.id).forEach(function (option) {
          html += '<li class="review-option' + (option.is_correct ? ' correct' : '') + '">' +
            '<span class="mark">' + (option.is_correct ? '✓' : '·') + '</span>' +
            '<span class="option-text">' + esc(option.text) + '</span></li>';
        });
        html += '</ul>';
        if (question.explanation) {
          html += '<p class="explanation"><strong>توضيح:</strong> ' + esc(question.explanation) + '</p>';
        }
        html += '</div>';
      });
    } else {
      html += '<p class="muted">لسه مفيش أسئلة. ضيف أول سؤال من الفورم اللي تحت.</p>';
    }
    html += '</section>';

    html += '<section class="panel form-panel"><h2>إضافة سؤال</h2>' +
      '<form class="form" data-form="question-save" data-id="' + exam.id + '">' +
        '<label class="field"><span>نص السؤال *</span>' +
          '<textarea name="text" rows="2" required minlength="5" ' +
          'placeholder="مثال: إيه الأمر اللي بيطبع نص على الشاشة في Python؟"></textarea></label>' +
        '<div class="option-grid">';
    for (var i = 1; i <= 4; i++) {
      html += '<label class="field"><span><input type="radio" name="correct" value="' + (i - 1) + '"' +
        (i === 1 ? ' required' : '') + '> الاختيار ' + i + (i <= 2 ? ' *' : '') + '</span>' +
        '<input type="text" name="option' + i + '" placeholder="نص الاختيار"></label>';
    }
    html += '</div><p class="hint">علّم الدايرة اللي جنب الاختيار الصح. لازم اختيارين على الأقل.</p>' +
      '<label class="field"><span>توضيح الإجابة (اختياري)</span>' +
        '<textarea name="explanation" rows="2" placeholder="بيظهر للطالب في صفحة النتيجة."></textarea></label>' +
      '<div class="form-actions"><button class="btn btn-primary" type="submit">إضافة السؤال</button></div>' +
      '</form></section>';

    html += '<section class="panel"><h2>حذف الامتحان</h2>' +
      '<p class="muted small">حذف الامتحان بيمسح أسئلته وكل محاولات الطلبة عليه.</p>' +
      '<button class="btn btn-danger" type="button" data-action="exam-delete" data-id="' + exam.id +
      '">حذف الامتحان</button></section>';

    setPage(html);
  }

  /* ------------------------------------------------------------ نتايج الامتحان */

  function viewResults(examId) {
    var user = currentUser();
    if (!user || user.role !== 'teacher') { flash('الصفحة دي للمدرسين.', 'info'); go('#/login'); return; }
    var exam = examById(examId);
    if (!exam) { notFound(); return; }
    var course = courseById(exam.course_id);
    if (!course || course.teacher_id !== user.id) { flash('الامتحان ده مش بتاعك.', 'error'); go('#/teacher'); return; }

    var attempts = attemptsOf(exam.id);
    var percents = attempts.map(function (a) { return a.percent; });
    var summary = {
      count: attempts.length,
      students: new Set(attempts.map(function (a) { return a.student_id; })).size,
      average: attempts.length ? Math.round(percents.reduce(function (s, p) { return s + p; }, 0) / attempts.length) : 0,
      best: attempts.length ? Math.max.apply(null, percents) : 0,
      passed: attempts.filter(function (a) { return a.percent >= exam.pass_percent; }).length
    };

    var html = '<nav class="breadcrumb"><a href="#/teacher">لوحة المدرس</a><span>/</span>' +
      '<a href="#/exam-edit/' + exam.id + '">' + esc(exam.title) + '</a><span>/</span>' +
      '<span>النتايج</span></nav>';

    html += '<section class="page-head"><div><h1>نتايج «' + esc(exam.title) + '»</h1>' +
      '<p class="muted">كل محاولات الطلبة، والدرجات بتتحسب تلقائيًا.</p></div>' +
      '<a class="btn btn-ghost" href="#/exam-edit/' + exam.id + '">رجوع للأسئلة</a></section>';

    html += '<div class="stat-grid">' +
      '<div class="stat"><strong>' + summary.count + '</strong><span>' +
        (summary.count === 1 ? 'محاولة' : 'محاولات') + '</span></div>' +
      '<div class="stat"><strong>' + summary.students + '</strong><span>' +
        (summary.students === 1 ? 'طالب' : 'طلاب') + '</span></div>' +
      '<div class="stat"><strong>' + summary.average + '%</strong><span>متوسط الدرجات</span></div>' +
      '<div class="stat"><strong>' + summary.best + '%</strong><span>أعلى درجة</span></div>' +
      '<div class="stat"><strong>' + summary.passed + '</strong><span>ناجح (من ' +
        exam.pass_percent + '%)</span></div></div>';

    html += '<section class="panel"><h2>محاولات الطلبة</h2>';
    if (attempts.length) {
      html += '<div class="table-wrap"><table class="table"><thead><tr><th>الطالب</th><th>الدرجة</th>' +
        '<th>النسبة</th><th>النتيجة</th><th>التاريخ</th><th></th></tr></thead><tbody>';
      attempts.forEach(function (attempt) {
        var student = userById(attempt.student_id);
        html += '<tr><td data-label="الطالب"><span class="cell-stack"><strong>' +
          esc(student ? student.name : '') + '</strong><span class="muted small">' +
          esc(student ? student.email : '') + '</span></span></td>' +
          '<td data-label="الدرجة">' + attempt.score + ' من ' + attempt.total + '</td>' +
          '<td data-label="النسبة">' + attempt.percent + '%</td>' +
          '<td data-label="النتيجة">' + (attempt.percent >= exam.pass_percent
            ? '<span class="badge badge-success">ناجح</span>'
            : '<span class="badge badge-warn">راسب</span>') + '</td>' +
          '<td class="muted small" data-label="التاريخ">' + fmtDate(attempt.created_at) + '</td>' +
          '<td data-label="المحاولة"><a class="btn btn-sm btn-ghost" href="#/attempt/' +
          attempt.id + '">مراجعة</a></td></tr>';
      });
      html += '</tbody></table></div>';
    } else {
      html += '<p class="muted">لسه محدش حل الامتحان ده.</p>';
    }
    html += '</section>';

    var questions = questionsOf(exam.id);
    html += '<section class="panel"><h2>أداء كل سؤال</h2>';
    if (questions.length) {
      html += '<div class="table-wrap"><table class="table"><thead><tr><th>السؤال</th><th>إجابات</th>' +
        '<th>صح</th><th>نسبة الصح</th></tr></thead><tbody>';
      questions.forEach(function (question, index) {
        var rows = DB.answers.filter(function (a) {
          return a.question_id === question.id &&
            attempts.some(function (t) { return t.id === a.attempt_id; });
        });
        var correct = rows.filter(function (a) { return a.is_correct; }).length;
        html += '<tr><td data-label="السؤال">' + (index + 1) + '. ' + esc(question.text) + '</td>' +
          '<td data-label="إجابات">' + rows.length + '</td>' +
          '<td data-label="صح">' + correct + '</td>' +
          '<td data-label="نسبة الصح">' + (rows.length ? Math.round(correct * 100 / rows.length) + '%' : '—') +
          '</td></tr>';
      });
      html += '</tbody></table></div>';
    } else {
      html += '<p class="muted">مفيش أسئلة في الامتحان.</p>';
    }
    html += '</section>';

    setPage(html);
  }

  function notFound() {
    setPage('<div class="panel empty"><h1>404</h1>' +
      '<p class="muted">الصفحة أو المحتوى اللي بتدور عليه مش موجود.</p>' +
      '<a class="btn btn-primary" href="#/">رجوع للرئيسية</a></div>');
  }

  /* ------------------------------------------------------------ الحذف والتعديل */

  function deleteCourse(courseId) {
    var exams = examsOf(courseId).map(function (e) { return e.id; });
    exams.forEach(deleteExam);
    DB.lessons = DB.lessons.filter(function (l) { return l.course_id !== courseId; });
    DB.enrollments = DB.enrollments.filter(function (e) { return e.course_id !== courseId; });
    DB.courses = DB.courses.filter(function (c) { return c.id !== courseId; });
    save();
  }

  function deleteExam(examId) {
    var attemptIds = attemptsOf(examId).map(function (a) { return a.id; });
    var questionIds = questionsOf(examId).map(function (q) { return q.id; });
    DB.answers = DB.answers.filter(function (a) {
      return attemptIds.indexOf(a.attempt_id) === -1 && questionIds.indexOf(a.question_id) === -1;
    });
    DB.attempts = DB.attempts.filter(function (a) { return a.exam_id !== examId; });
    DB.options = DB.options.filter(function (o) { return questionIds.indexOf(o.question_id) === -1; });
    DB.questions = DB.questions.filter(function (q) { return q.exam_id !== examId; });
    DB.exams = DB.exams.filter(function (e) { return e.id !== examId; });
    save();
  }

  function deleteQuestion(questionId) {
    var question = questionById(questionId);
    if (!question) return;
    DB.options = DB.options.filter(function (o) { return o.question_id !== questionId; });
    DB.answers = DB.answers.filter(function (a) { return a.question_id !== questionId; });
    DB.questions = DB.questions.filter(function (q) { return q.id !== questionId; });
    questionsOf(question.exam_id).forEach(function (item, index) { item.position = index + 1; });
    save();
  }

  function deleteLesson(lessonId) {
    var lesson = lessonById(lessonId);
    if (!lesson) return;
    DB.lessons = DB.lessons.filter(function (l) { return l.id !== lessonId; });
    lessonsOf(lesson.course_id).forEach(function (item, index) { item.position = index + 1; });
    save();
  }

  function moveLesson(lessonId, direction) {
    var lesson = lessonById(lessonId);
    if (!lesson) return;
    var list = lessonsOf(lesson.course_id);
    var index = list.findIndex(function (l) { return l.id === lessonId; });
    var swapWith = direction === 'up' ? index - 1 : index + 1;
    if (swapWith < 0 || swapWith >= list.length) return;
    var a = list[index];
    var b = list[swapWith];
    var tmp = a.position;
    a.position = b.position;
    b.position = tmp;
    save();
  }

  /* ------------------------------------------------------------ الراوتر */

  function parseHash() {
    var raw = location.hash.replace(/^#/, '') || '/';
    var query = {};
    var qIndex = raw.indexOf('?');
    if (qIndex !== -1) {
      raw.slice(qIndex + 1).split('&').forEach(function (pair) {
        if (!pair) return;
        var parts = pair.split('=');
        query[decodeURIComponent(parts[0])] = decodeURIComponent((parts[1] || '').replace(/\+/g, ' '));
      });
      raw = raw.slice(0, qIndex);
    }
    return { parts: raw.split('/').filter(Boolean), query: query };
  }

  function go(hash) {
    if (location.hash === hash) {
      renderHeader();
      route();
    } else {
      location.hash = hash;
    }
  }

  function route() {
    var parsed = parseHash();
    var p = parsed.parts;
    var id = function (i) { return Number(p[i]); };

    if (!p.length) { viewHome(parsed.query); return; }

    switch (p[0]) {
      case 'login': viewLogin(); break;
      case 'signup': viewSignup(); break;
      case 'student': viewStudent(); break;
      case 'teacher': viewTeacher(); break;
      case 'course-new': viewCourseForm(null); break;
      case 'course':
        if (p[2] === 'edit') viewCourseForm(id(1)); else viewCourse(id(1));
        break;
      case 'lesson':
        if (p[2] === 'edit') viewLessonForm(id(1), null); else viewLesson(id(1));
        break;
      case 'lesson-new': viewLessonForm(null, id(1)); break;
      case 'exam': viewExam(id(1)); break;
      case 'exam-edit': viewExamEdit(id(1)); break;
      case 'attempt': viewAttempt(id(1)); break;
      case 'exams': viewExams(id(1)); break;
      case 'results': viewResults(id(1)); break;
      default: notFound();
    }
  }

  /* ------------------------------------------------------------ الفورمز */

  function fieldErrors(errors) {
    errors.forEach(function (message) { flash(message, 'error'); });
  }

  function handleSubmit(event) {
    var form = event.target;
    var kind = form.getAttribute('data-form');
    if (!kind) return;
    event.preventDefault();

    var data = new FormData(form);
    var user = currentUser();

    if (kind === 'search') {
      var term = String(data.get('q') || '').trim();
      go(term ? '#/?q=' + encodeURIComponent(term) : '#/');
      return;
    }

    if (kind === 'signup') {
      var name = String(data.get('name') || '').trim();
      var email = String(data.get('email') || '').trim().toLowerCase();
      var password = String(data.get('password') || '');
      var role = String(data.get('role') || 'student');
      var errors = [];
      if (name.length < 3) errors.push('اكتب اسمك كامل (3 حروف على الأقل).');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.push('اكتب بريد إلكتروني صحيح، زي example@mail.com.');
      if (password.length < 6) errors.push('كلمة السر لازم تكون 6 حروف أو أرقام على الأقل.');
      if (role !== 'teacher' && role !== 'student') errors.push('اختار نوع الحساب: مدرس أو طالب.');
      if (!errors.length && DB.users.some(function (u) { return u.email === email; })) {
        errors.push('البريد ده متسجل قبل كده. جرّب تسجّل دخول.');
      }
      if (errors.length) {
        fieldErrors(errors);
        viewSignup({ name: name, email: email, role: role });
        return;
      }
      var newUser = { id: nextId('users'), name: name, email: email, password: hashPassword(password),
        role: role, created_at: nowISO() };
      DB.users.push(newUser);
      DB.session.uid = newUser.id;
      save();
      flash('أهلاً بيك يا ' + name + '! الحساب اتعمل بنجاح.', 'success');
      go(role === 'teacher' ? '#/teacher' : '#/student');
      return;
    }

    if (kind === 'login') {
      var loginEmail = String(data.get('email') || '').trim().toLowerCase();
      var loginPassword = String(data.get('password') || '');
      var found = DB.users.filter(function (u) { return u.email === loginEmail; })[0];
      if (!found || found.password !== hashPassword(loginPassword)) {
        flash('البريد الإلكتروني أو كلمة السر غلط. جرّب تاني.', 'error');
        viewLogin();
        return;
      }
      DB.session.uid = found.id;
      save();
      flash('أهلاً بيك تاني يا ' + found.name + '!', 'success');
      go(found.role === 'teacher' ? '#/teacher' : '#/student');
      return;
    }

    if (kind === 'enroll') {
      if (!user || user.role !== 'student') { flash('التسجيل للطلبة بس.', 'info'); go('#/login'); return; }
      var enrollCourseId = Number(form.getAttribute('data-id'));
      addEnrollment(enrollCourseId, user.id);
      save();
      var enrollCourse = courseById(enrollCourseId);
      flash('تم التسجيل في كورس «' + (enrollCourse ? enrollCourse.title : '') + '». بالتوفيق!', 'success');
      go('#/course/' + enrollCourseId);
      return;
    }

    if (kind === 'submit-exam') {
      if (!user || user.role !== 'student') { go('#/login'); return; }
      var examId = Number(form.getAttribute('data-id'));
      var exam = examById(examId);
      if (!exam) { notFound(); return; }
      var answers = {};
      data.forEach(function (value, key) {
        if (key.charAt(0) === 'q') answers[key] = value;
      });
      gradeExam(exam, answers);
      return;
    }

    if (kind === 'course-save') {
      if (!user || user.role !== 'teacher') { go('#/login'); return; }
      var courseId = form.getAttribute('data-id');
      var title = String(data.get('title') || '').trim();
      var description = String(data.get('description') || '').trim();
      var subject = String(data.get('subject') || '').trim();
      var isPublished = data.get('is_published') ? 1 : 0;
      if (title.length < 4) {
        flash('اكتب اسم الكورس (4 حروف على الأقل).', 'error');
        viewCourseForm(courseId ? Number(courseId) : null);
        return;
      }
      if (courseId) {
        var existing = courseById(Number(courseId));
        if (!existing || existing.teacher_id !== user.id) { flash('الكورس ده مش بتاعك.', 'error'); go('#/teacher'); return; }
        existing.title = title;
        existing.description = description;
        existing.subject = subject;
        existing.is_published = isPublished;
        save();
        flash('تم حفظ تعديلات الكورس.', 'success');
        go('#/course/' + existing.id);
      } else {
        var created = addCourse(user.id, title, description, subject);
        courseById(created).is_published = isPublished;
        save();
        flash('تم إنشاء الكورس. ضيف أول درس بقى.', 'success');
        go('#/course/' + created);
      }
      return;
    }

    if (kind === 'lesson-save') {
      if (!user || user.role !== 'teacher') { go('#/login'); return; }
      var lessonId = form.getAttribute('data-id');
      var courseId2 = Number(form.getAttribute('data-course'));
      var lessonTitle = String(data.get('title') || '').trim();
      var lessonDescription = String(data.get('description') || '').trim();
      var videoUrl = String(data.get('video_url') || '').trim();
      var videoId = youtubeId(videoUrl);
      if (lessonTitle.length < 3) {
        flash('اكتب عنوان الدرس (3 حروف على الأقل).', 'error');
        viewLessonForm(lessonId ? Number(lessonId) : null, courseId2);
        return;
      }
      if (!videoId) {
        flash('لينك الفيديو لازم يكون لينك يوتيوب صحيح (watch أو youtu.be).', 'error');
        viewLessonForm(lessonId ? Number(lessonId) : null, courseId2);
        return;
      }
      if (lessonId) {
        var lesson = lessonById(Number(lessonId));
        if (!lesson) { notFound(); return; }
        lesson.title = lessonTitle;
        lesson.description = lessonDescription;
        lesson.video_id = videoId;
        save();
        flash('تم حفظ تعديلات الدرس.', 'success');
        go('#/course/' + lesson.course_id);
      } else {
        addLesson(courseId2, lessonTitle, videoId, lessonDescription);
        save();
        flash('تم إضافة الدرس.', 'success');
        go('#/course/' + courseId2);
      }
      return;
    }

    if (kind === 'exam-save') {
      if (!user || user.role !== 'teacher') { go('#/login'); return; }
      var examCourseId = Number(form.getAttribute('data-course'));
      var examTitle = String(data.get('title') || '').trim();
      var examDescription = String(data.get('description') || '').trim();
      var passPercent = Math.max(0, Math.min(100, Number(data.get('pass_percent') || 50) || 50));
      if (examTitle.length < 3) {
        flash('اكتب اسم الامتحان (3 حروف على الأقل).', 'error');
        viewExams(examCourseId);
        return;
      }
      var newExam = addExam(examCourseId, examTitle, examDescription, passPercent);
      save();
      flash('تم إنشاء الامتحان. ضيف الأسئلة بقى.', 'success');
      go('#/exam-edit/' + newExam);
      return;
    }

    if (kind === 'exam-settings') {
      var settingsExamId = Number(form.getAttribute('data-id'));
      var settingsExam = examById(settingsExamId);
      if (!settingsExam) { notFound(); return; }
      var newTitle = String(data.get('title') || '').trim();
      if (newTitle.length < 3) {
        flash('اكتب اسم الامتحان (3 حروف على الأقل).', 'error');
        viewExamEdit(settingsExamId);
        return;
      }
      settingsExam.title = newTitle;
      settingsExam.description = String(data.get('description') || '').trim();
      settingsExam.pass_percent = Math.max(0, Math.min(100, Number(data.get('pass_percent') || 50) || 50));
      save();
      flash('تم حفظ إعدادات الامتحان.', 'success');
      go('#/exam-edit/' + settingsExamId);
      return;
    }

    if (kind === 'question-save') {
      var questionExamId = Number(form.getAttribute('data-id'));
      var questionText = String(data.get('text') || '').trim();
      var explanation = String(data.get('explanation') || '').trim();
      var correctIndex = String(data.get('correct') || '');
      var optionTexts = [];
      for (var i = 1; i <= 4; i++) {
        var value = String(data.get('option' + i) || '').trim();
        if (value) optionTexts.push(value);
      }
      var correctValue = String(data.get('option' + (Number(correctIndex) + 1)) || '').trim();
      if (questionText.length < 5) {
        flash('اكتب نص السؤال (5 حروف على الأقل).', 'error');
        viewExamEdit(questionExamId);
        return;
      }
      if (optionTexts.length < 2) {
        flash('اكتب اختيارين على الأقل للسؤال.', 'error');
        viewExamEdit(questionExamId);
        return;
      }
      if (!correctValue) {
        flash('حدد الاختيار الصح من الدايرة اللي جنبه.', 'error');
        viewExamEdit(questionExamId);
        return;
      }
      addQuestion(questionExamId, questionText, optionTexts, Number(correctIndex), explanation);
      save();
      flash('تم إضافة السؤال.', 'success');
      go('#/exam-edit/' + questionExamId);
      return;
    }

    if (kind === 'delete-course') {
      var deleteId = Number(form.getAttribute('data-id'));
      var course = courseById(deleteId);
      if (!course) { notFound(); return; }
      if (!window.confirm('متأكد إنك عايز تحذف الكورس؟ هيتم حذف كل الدروس والامتحانات ونتايج الطلبة.')) return;
      deleteCourse(deleteId);
      flash('تم حذف الكورس وكل دروسه وامتحاناته.', 'success');
      go('#/teacher');
    }
  }

  function handleClick(event) {
    var target = event.target.closest('[data-action]');
    if (!target) return;
    var action = target.getAttribute('data-action');
    var id = Number(target.getAttribute('data-id'));

    if (action === 'logout') {
      DB.session.uid = null;
      save();
      flash('خرجت من حسابك. مستنيينك ترجع.', 'info');
      go('#/');
      return;
    }

    if (action === 'reset') {
      if (!window.confirm('هيتم مسح كل البيانات من المتصفح ده وإرجاع البيانات التجريبية من الأول. متأكد؟')) return;
      resetAll();
      flash('تم إرجاع البيانات التجريبية من الأول.', 'success');
      go('#/');
      return;
    }

    if (action === 'lesson-move') {
      moveLesson(id, target.getAttribute('data-dir'));
      route();
      return;
    }

    if (action === 'lesson-delete') {
      var lesson = lessonById(id);
      if (!lesson) return;
      if (!window.confirm('تحذف الدرس ده؟')) return;
      var courseId = lesson.course_id;
      deleteLesson(id);
      flash('تم حذف الدرس.', 'success');
      go('#/course/' + courseId);
      return;
    }

    if (action === 'course-delete') {
      if (!window.confirm('تحذف الكورس وكل دروسه وامتحاناته؟')) return;
      deleteCourse(id);
      flash('تم حذف الكورس.', 'success');
      go('#/teacher');
      return;
    }

    if (action === 'question-delete') {
      if (!window.confirm('تحذف السؤال ده؟')) return;
      deleteQuestion(id);
      flash('تم حذف السؤال.', 'success');
      route();
      return;
    }

    if (action === 'exam-delete') {
      var exam = examById(id);
      if (!exam) return;
      if (!window.confirm('تحذف الامتحان وكل نتايجه؟')) return;
      var courseId2 = exam.course_id;
      deleteExam(id);
      flash('تم حذف الامتحان.', 'success');
      go('#/exams/' + courseId2);
    }
  }

  /* ------------------------------------------------------------ بداية التشغيل */

  document.addEventListener('submit', handleSubmit);
  document.addEventListener('click', handleClick);
  window.addEventListener('hashchange', function () {
    renderHeader();
    route();
  });

  load();
  if (!location.hash) {
    location.replace(location.pathname + '#/');
  }
  renderHeader();
  renderFooter();
  route();
})();
