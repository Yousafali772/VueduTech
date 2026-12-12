/* VU Edu Tech theme JS, from the approved preview (light-theme-preview).
   Null-guarded so it also runs on inner pages, which lack the homepage-only
   sections (hero search, course codes, quiz, GPA calculator, Pro unlock, demo).
   On inner pages only the header (dark mode, menu, dropdowns) is active. */

(function(){
  var HANDOUTS = "/handout-notes/handout/";
  var COURSES = [["BIF101", "Introduction to Bioinformatics"], ["BIF401", "Bioinformatics I"], ["BIF501", "Introduction to Computational Biology"], ["BIO102", "Bio102"], ["BIO202", "Biochemistry-1"], ["BIO204", "Advances in Fermentation Technology"], ["BIO301", "Essentials of Genetics"], ["BIO302", "Bio302"], ["BIO303", "Biochemistry Ii"], ["BIO401", "Introduction to Biostatistics"], ["BIO503", "Physics in Biology and Medicine"], ["BIO732", "Gene Manipulation and Genetic Engineering"], ["BNK601", "Banking Laws and Practices"], ["BNK603", "Consumer Banking"], ["BNK604", "Management Of Financial Institutions"], ["BNK611", "Bnk611"], ["BT101", "Ecology, Biodiversity & Evolution"], ["BT201", "Microbiology BT"], ["BT301", "Introduction to Biotechnology"], ["BT302", "Essential Clinical Immunology"], ["BT401", "Genetic Resources And Conservation"], ["BT403", "Agricultural Biotechnology"], ["BT404", "Food Biotechnology"], ["BT503", "Environmental Biotechnology"], ["BT511", "Biotechnology"], ["BT605", "Boethics, Biosafety And Biosecurity"], ["BT733", "Boethics, Biosafety And Biosecurity"], ["CS001", "Computer Proficiency License"], ["CS101", "Introduction to Computing"], ["CS201", "Introduction to Programming"], ["CS202", "Fundamentals of Front End Development"], ["CS204", "Cyber Law"], ["CS205", "Information Security"], ["CS206", "Introduction To Network Design And Analysis"], ["CS301", "Data Structures"], ["CS302", "Digital Logic & Design"], ["CS304", "Object Oriented Programming"], ["CS311", "Introduction to Web Services Development"], ["CS312", "Database Modeling and Design"], ["CS401", "Assembly Language Programming"], ["CS402", "Theory of Automata"], ["CS403", "Database Management System"], ["CS405", "Database Programming using Oracle"], ["CS407", "Routing and Switching"], ["CS408", "Human-Computer Interaction"], ["CS411", "Visual Programming"], ["CS431", "Introduction to Wireless Networks Course"], ["CS432", "Booklet of Network Modeling and Simulation"], ["CS435", "Cloud Computing"], ["CS501", "Advance Computer Architecture"], ["CS502", "Fundamentals of Algorithms"], ["CS504", "Software Engineering I"], ["CS506", "Web Design and Development"], ["CS507", "Information System"], ["CS508", "Modern Programming Languages"], ["CS601", "Introduction to Database Management"], ["CS602", "Computer Graphics"], ["CS603", "Software Architecture and Design"], ["CS604", "Operating System"], ["CS605", "Software Engineering II"], ["CS606", "Compiler Construction"], ["CS607", "Artificial Intelligence"], ["CS608", "Software Verification and Validation"], ["CS609", "System Programming"], ["CS610", "System Programming"], ["CS611", "Software Quality Engineering"], ["CS614", "Data Warehousing"], ["CS615", "Software Project Management"], ["CS701", "Theory of Computation"], ["CS702", "Advanced Algorithms Analysis and Design"], ["CS704", "Advance Computer Architecture II"], ["CS711", "Software Design"], ["ECO402", "Micro Economics"], ["ECO403", "Macroeconomics"], ["ECO404", "Managerial Economics"], ["ECO406", "Fundamental of Math Economics"], ["ECO501", "Development Economics"], ["ECO601", "Business Econometrics"], ["ECO606", "Mathematical Economics"], ["ECO614", "Microeconomic Analysis"], ["EDU201", "Learning Theories"], ["EDU302", "Human Development and Learning"], ["EDU303", "Child Development"], ["EDU304", "Introduction to Guidance and Counselling"], ["EDU305", "Classroom Management"], ["EDU401", "Contemporary Issues and Trends in Education"], ["EDU402", "Teaching Mathematics"], ["EDU403", "Art Craft and Calligraphy"], ["EDU405", "Classroom Assessment"], ["EDU406", "Critical Thinking and Reflective Practices"], ["EDU410", "Edu410"], ["EDU411", "Edu411"], ["EDU430", "Education"], ["EDU431", "Test Development and Evaluation"], ["EDU433", "Professionalism in Teaching"], ["EDU501", "School, Community and Teacher"], ["EDU505", "Educational Development in Pakistan"], ["EDU510", "Teaching Mathematics"], ["EDU512", "Teaching of Islamic Studies"], ["EDU514", "Edu514"], ["EDU515", "Teaching of Geography"], ["EDU516", "Teaching of English"], ["EDU601", "Philosophies of Education"], ["EDU602", "Educational Leadership and Management"], ["EDU603", "Edu603"], ["EDU604", "Comparative Education"], ["EDU654", "Technology"], ["ENG001", "Elementary English"], ["ENG101", "English Comprehension"], ["ENG201", "Business and Technical English"], ["ENG301", "Business Communication"], ["ENG401", "Poetry"], ["ENG501", "History of English Language"], ["ENG502", "Introduction to Linguistics"], ["ENG503", "Introduction to ELT"], ["ENG504", "Second Language Acquisition"], ["ENG505", "Language Learning Theories"], ["ENG506", "SWorld Englishes"], ["ENG507", "Phonetics and Phonology"], ["ENG508", "Semantics and Pragmatics"], ["ENG509", "Morphology and Syntax"], ["ENG510", "Sociolinguistics"], ["ENG511", "Psycholinguistics"], ["ENG512", "Bilingualism"], ["ENG513", "Language Teaching Methods"], ["ENG514", "Teaching Listening and Speaking Skills"], ["ENG515", "Teaching of Reading and Writing Skills"], ["ENG516", "Teaching of Business Communication"], ["ENG517", "Computer Assisted Language Learning"], ["ENG518", "Research Methodology"], ["ENG519", "Eng519"], ["ENG521", "Language Classroom Management"], ["ENG522", "Applied Linguistics"], ["ENG523", "Discourse Analysis"], ["ETH201", "Ethics for non muslim"], ["ETH202", "Ethics (for Non-Muslims)"], ["GSC101", "Gsc101"], ["GSC201", "General Science"], ["ISL202", "Islamic Studies"], ["ISL3563", "Arabic Language II"], ["MCM301", "Introduction to Mass Communication"], ["MCM304", "Mass Media in Pakistan"], ["MCM310", "Journalistic Writings"], ["MCM311", "Reporting and Sub editing"], ["MCM401", "Fundamentals of Public Relations"], ["MCM404", "Globalization of Media"], ["MCM411", "Introduction to Broadcasting"], ["MCM431", "Development Communication"], ["MCM501", "Advertising"], ["MCM511", "Theories of Communication"], ["MCM514", "Feature & Column Writing"], ["MCM515", "Radio News, Reporting and Production"], ["MCM516", "TV News Reporting and Production"], ["MCM517", "Online Journalism"], ["MCM520", "Contemporary Mass Media"], ["MCM531", "Banking Laws and Practices"], ["MCM532", "Magazine Journalism"], ["MGMT611", "Human Relations"], ["MGMT614", "Supply Chain Management"], ["MGMT617", "Production Planning and Inventory Control"], ["MGMT622", "Management Skills"], ["MGMT623", "Leadership & Team Management"], ["MGMT625", "Change Management"], ["MGMT627", "Project Management"], ["MGMT628", "Organization Development"], ["MGMT630", "Knowledge Management"], ["MGT101", "Basics of Financial Accounting"], ["MGT201", "Financial Management"], ["MGT211", "Introduction to Business"], ["MGT301", "Principal of Marketing"], ["MGT401", "Financial Accounting II"], ["MGT402", "Cost & Management Accounting"], ["MGT404", "Introduction to Managerial Accounting"], ["MGT411", "Money & Banking"], ["MGT501", "Human Resource Management"], ["MGT502", "Organizational Behavior"], ["MGT503", "Principles of Management"], ["MGT504", "Organization Theory and Design"], ["MGT510", "Total Quality Management"], ["MGT520", "International Business"], ["MGT601", "SME Management"], ["MGT603", "Strategic Management"], ["MGT604", "Management of Financial Institutions"], ["MGT610", "Business Ethics"], ["MGT611", "Business and Labour Laws"], ["MGT612", "Corporate Law"], ["MGT613", "Production and Operations Management"], ["MGT621", "Administrative Law & Accountability"], ["MTH001", "Elementary Mathematics"], ["MTH100", "General Mathematics"], ["MTH101", "Calculus And Analytical Geometry"], ["MTH102", "Basic Algebra and Trigonometry"], ["MTH104", "Sets and Logic"], ["MTH201", "Multivariable Calculus"], ["MTH202", "Discrete Mathematics"], ["MTH301", "Calculus II"], ["MTH302", "Business Mathematics & Statistics"], ["MTH303", "Mathematical Method"], ["MTH401", "Differential Equations"], ["MTH501", "Linear Algebra"], ["MTH601", "Operations Research"], ["MTH603", "Multivariable Calculus"], ["MTH621", "Real Analysis I"], ["MTH622", "Vectors And Classical Mechanics"], ["MTH631", "Real Analysis II"], ["MTH632", "Complex Variables And Applications"], ["MTH633", "Mth633"], ["MTH634", "General Topology"], ["MTH641", "Introduction to Functional Analysis"], ["PAK301", "Pakistan Studies"], ["PSY101", "Introduction to Psychology"], ["PSY401", "Clinical Psychology"], ["PSY402", "Experimental Psychology"], ["PSY403", "Social Psychology"], ["PSY404", "Abnormal Psychology"], ["PSY405", "Personality Psychology"], ["PSY406", "Sport Psychology"], ["PSY407", "Sport Psychology"], ["PSY408", "Health Psychology"], ["PSY409", "Positive Psychology"], ["PSY502", "History & Systems of Psychology"], ["PSY504", "Cognitive Psychology"], ["PSY505", "IDevelopmental Psychology"], ["PSY510", "Organizational Psychology"], ["PSY511", "Environmental Psychology"], ["PSY512", "Gender Issues in Psychology"], ["PSY513", "Psy513"], ["PSY514", "Consumer Psychology"], ["PSY515", "Cross-Cultural Psychology"], ["PSY516", "Statistics in Psychology"], ["PSY610", "Neurological Bases of Behavior"], ["PSY611", "Ethical Issues in Psychology"], ["PSY631", "Psychological Testing & Measurements"], ["PSY632", "Theory and Practice of Counseling"], ["STA301", "Statistics and Probability"], ["URD101", "Introduction to Urdu"], ["ZOO101", "Biological Techniques"], ["ZOO302", "Animal Form & Function II"], ["ZOO401", "Introduction to Limnology"], ["ZOO404", "General Themes In Physiology"], ["ZOO501", "Principles of development in biology"], ["ZOO503", "Zoogeography-and-Paleontolog"], ["ZOO506", "Applied Entomology & Pest Managment"], ["ZOO507", "General Ecology"], ["ZOO510", "Economic Zoology"]];

  var NEW_COURSES = "BIF401P BIF601 BIF602 BIF604 BIF731 BIO504T BIO505T BIO506P BIO506T BIO5101 BIO731 BIO734 BIT701 BIT703 BIT710 BIT715 BNK610 BNK612 BT501 BT504 BT511T BT513T BT514T BT612T BT732 BT734 BT735 CS201P CS301P CS302P CS304P CS306 CS315 CS401P CS403P CS406 CS441 CS442 CS505P CS521 CS603P CS604P CS607P CS608 CS610P CS619 CS627 CS636 CS707 CS709 CS712 CS716 CS723 ECE101 ECE204 ECO603 ECO605 ECO607 ECO610 ECO613 ECO614 ECO615 EDU306 EDU404 EDUA305 ENG527 ETH100 ETH202 FIN704 HRM623 HRM625 HRM626 ISL3563 IT601 IT601P IT602 MB501T MB504 MB504T MCD403 MCD504 MGMT510 MGMT615 MGMT728 MGT513 MGT522 MGT605 MGT623 MGT703 MGT705 MGT713 MKT611 MKT625 MTH624 PAK522 PSC201 PSC401 PSYP402 PSYP610 PSYP631 SE601 SE601P SE602 SOC201 SOC509 SOC601 SOC603 SOC604 SOC605 SOC606 SOC607 SOC608 SOC610 SOC611 SOC612 SOC614 SOC617 STA631 STA643 STA644 VU001 ZOO501P ZOO501T ZOO511T ZOO512T".split(" ");
  NEW_COURSES.forEach(function(code){
    COURSES.push([code, "Newly added subject", "/files/" + code + "/"]);
  });
  var PAGE_CODES = "ACC311 ACC501 BIF101 BIF401 BIF401P BIF401T BIF402 BIF501 BIF601 BIF602 BIF604 BIF731 BIF733 BIO101 BIO102 BIO201 BIO202 BIO203 BIO203P BIO204 BIO301 BIO302 BIO303 BIO401 BIO502 BIO503 BIO504T BIO505 BIO505T BIO506P BIO506T BIO5101 BIO731 BIO732 BIO734 BIT701 BIT703 BIT710 BIT715 BNK601 BNK603 BNK604 BNK610 BNK611 BNK612 BT101 BT102 BT201 BT301 BT302 BT401 BT402 BT403 BT404 BT405 BT406 BT501 BT503 BT504 BT505 BT511 BT511T BT513T BT514T BT601 BT603 BT605 BT612T BT732 BT733 BT734 BT735 CCS625 CHE201 CHE301 CS001 CS101 CS201 CS201P CS202 CS202P CS204 CS205 CS206 CS301 CS301P CS302 CS302P CS304 CS304P CS306 CS310 CS311 CS312 CS315 CS401 CS401P CS402 CS403 CS403P CS405 CS406 CS407 CS408 CS409 CS410 CS411 CS420 CS431 CS432 CS435 CS441 CS442 CS501 CS502 CS504 CS505 CS505P CS506 CS507 CS508 CS510 CS511 CS521 CS601 CS602 CS603 CS603P CS604 CS604P CS605 CS606 CS607 CS607P CS608 CS609 CS610 CS610P CS611 CS614 CS615 CS619 CS620 CS621 CS625 CS627 CS636 CS701 CS702 CS703 CS704 CS706 CS707 CS708 CS709 CS710 CS711 CS712 CS716 CS718 CS723 CS724 CS726 DU501 ECE101 ECE201 ECE202 ECE203 ECE204 ECE301 ECE302 ECE402 ECO302 ECO303 ECO401 ECO402 ECO403 ECO404 ECO406 ECO501 ECO601 ECO603 ECO605 ECO606 ECO607 ECO610 ECO612 ECO613 ECO614 ECO615 ECO622 EDU101 EDU201 EDU301 EDU302 EDU303 EDU304 EDU305 EDU306 EDU401 EDU402 EDU403 EDU404 EDU405 EDU406 EDU409 EDU410 EDU411 EDU430 EDU431 EDU433 EDU501 EDU505 EDU510 EDU512 EDU514 EDU515 EDU516 EDU601 EDU602 EDU603 EDU604 EDU654 EDU705 EDU712 EDUA305 EDUA402 EDUA403 EDUA405 EDUA406 EDUA411 ENG001 ENG101 ENG201 ENG301 ENG3201 ENG401 ENG501 ENG502 ENG503 ENG504 ENG505 ENG506 ENG507 ENG508 ENG509 ENG510 ENG511 ENG512 ENG513 ENG514 ENG515 ENG516 ENG517 ENG518 ENG519 ENG520 ENG521 ENG522 ENG523 ENG524 ENG527 ENG529 ETH100 ETH201 ETH202 FIN611 FIN621 FIN622 FIN623 FIN624 FIN625 FIN630 FIN704 FIN711 GEN731 GEN732 GSC101 GSC201 GSCA201 HRM611 HRM613 HRM617 HRM623 HRM624 HRM625 HRM626 HRM627 HRM628 HRM733 ISI202 ISL1151 ISL1252 ISL1253 ISL201 ISL202 ISL2351 ISL2352 ISL3560 ISL3561 ISL3562 ISL3563 IT430 IT601 IT601P IT602 MB501P MB501T MB502P MB502T MB504 MB504T MCD401 MCD402 MCD403 MCD404 MCD504 MCM101 MCM301 MCM304 MCM310 MCM311 MCM401 MCM404 MCM411 MCM431 MCM501 MCM511 MCM514 MCM515 MCM516 MCM517 MCM520 MCM531 MCM532 MCM601 MCM604 MCM610 MCMP310 MCMP311 MCMP501 MCMP514 MCMP517 MCMP531 MCMP532 MG211 MGMT510 MGMT611 MGMT614 MGMT615 MGMT617 MGMT622 MGMT623 MGMT625 MGMT627 MGMT628 MGMT629 MGMT630 MGMT728 MGMT731 MGT101 MGT111 MGT201 MGT211 MGT301 MGT302 MGT401 MGT402 MGT404 MGT411 MGT501 MGT502 MGT503 MGT504 MGT510 MGT513 MGT520 MGT522 MGT601 MGT602 MGT603 MGT604 MGT605 MGT610 MGT611 MGT612 MGT613 MGT621 MGT623 MGT703 MGT705 MGT713 MGT725 MGTE630 MIC501T MKT529 MKT530 MKT603 MKT610 MKT611 MKT624 MKT625 MKT630 MTH001 MTH100 MTH101 MTH102 MTH103 MTH104 MTH201 MTH202 MTH301 MTH302 MTH303 MTH304 MTH401 MTH403 MTH404 MTH405 MTH501 MTH601 MTH603 MTH621 MTH622 MTH623 MTH624 MTH631 MTH632 MTH633 MTH634 MTH641 MTH642 MTH643 MTH644 MTH645 MTH646 MTH647 ODAY502 OO519 PAD603 PAK301 PAK302 PAK522 PHY101 PKA522 PSC201 PSC401 PSY101 PSY312 PSY401 PSY402 PSY403 PSY404 PSY405 PSY406 PSY407 PSY408 PSY409 PSY502 PSY504 PSY505 PSY510 PSY511 PSY512 PSY513 PSY514 PSY515 PSY516 PSY610 PSY611 PSY631 PSY632 PSYP402 PSYP610 PSYP631 SE601 SE601P SE602 SEC001 SL202 SOC101 SOC201 SOC301 SOC302 SOC401 SOC402 SOC403 SOC404 SOC509 SOC601 SOC602 SOC603 SOC604 SOC605 SOC606 SOC607 SOC608 SOC609 SOC610 SOC611 SOC612 SOC614 SOC617 STA100 STA301 STA304 STA404 STA406 STA631 STA632 STA641 STA642 STA643 STA644 STAT408 SY512 TH302 URD101 VU001 ZOO101 ZOO302 ZOO401 ZOO404 ZOO501 ZOO501P ZOO501T ZOO503 ZOO506 ZOO507 ZOO510 ZOO511T ZOO512T".split(" ");
  function courseUrl(c){ return c[2] || (PAGE_CODES.indexOf(c[0]) > -1 ? "/files/" + c[0] + "/" : HANDOUTS); }

  /* Dark mode toggle (in-memory only) */
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function(){
    var root = document.documentElement;
    var dark = root.getAttribute('data-theme') !== 'dark';
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    document.getElementById('themeIcon').innerHTML = dark
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
      : '<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z"/>';
  });

  /* Mobile menu + dropdowns */
  var menuBtn = document.getElementById('menuBtn'), navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', function(){
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('.nav-item').forEach(function(item){
    var btn = item.querySelector('.nav-btn');
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.nav-item.open').forEach(function(i){
        i.classList.remove('open');
        i.querySelector('.nav-btn').setAttribute('aria-expanded','false');
      });
      if(!wasOpen){ item.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
    });
  });
  document.addEventListener('click', function(){
    document.querySelectorAll('.nav-item.open').forEach(function(i){ i.classList.remove('open'); });
  });
  navLinks.addEventListener('click', function(e){
    if(e.target.closest('.dropdown a')) navLinks.classList.remove('open');
  });
  }

  /* Hero search over real course codes */
  var input = document.getElementById('heroSearchInput');
  var results = document.getElementById('searchResults');
  var searchBtn = document.getElementById('searchBtn');
  if (input && results) {
  function findCourses(q){
    q = q.trim().toLowerCase();
    if(!q) return [];
    var starts = [], contains = [];
    COURSES.forEach(function(c){
      var code = c[0].toLowerCase(), name = c[1].toLowerCase();
      if(code.indexOf(q) === 0) starts.push(c);
      else if(code.indexOf(q) > -1 || name.indexOf(q) > -1) contains.push(c);
    });
    return starts.concat(contains).slice(0, 8);
  }
  function renderResults(){
    var q = input.value;
    if(!q.trim()){ results.classList.remove('show'); input.setAttribute('aria-expanded','false'); return; }
    var found = findCourses(q);
    if(!found.length){
      results.innerHTML = '<div class="sr-empty">No course found for this search. Check the code, for example CS101.</div>';
    } else {
      results.innerHTML = found.map(function(c){
        return '<a class="sr-item" role="option" href="' + courseUrl(c) + '"><span class="sr-code">' + c[0] + '</span><span><b>' + c[1] + '</b><span>' + (courseUrl(c) !== HANDOUTS ? 'Handout notes, midterm and final files' : 'Opens on the handouts page') + '</span></span><span class="go">Open →</span></a>';
      }).join('');
    }
    results.classList.add('show');
    input.setAttribute('aria-expanded','true');
  }
  input.addEventListener('input', renderResults);
  input.addEventListener('focus', renderResults);
  document.addEventListener('click', function(e){
    if(!e.target.closest('.search-wrap')) results.classList.remove('show');
  });
  searchBtn.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
    setTimeout(function(){ input.focus(); }, 350);
  });
  } else if (searchBtn) {
    searchBtn.addEventListener('click', function(){ window.location.href = '/'; });
  }

  /* Browsable course codes */
  var chipsBox = document.getElementById('codeChips');
  var codeFilter = document.getElementById('codeFilter');
  var showAllBtn = document.getElementById('showAllCodes');
  var codeCount = document.getElementById('codeCount');
  var showAll = false;
  if (chipsBox && codeFilter && showAllBtn && codeCount) {
  function renderCodes(){
    var q = codeFilter.value.trim().toLowerCase();
    var list = COURSES.filter(function(c){
      return !q || c[0].toLowerCase().indexOf(q) > -1 || c[1].toLowerCase().indexOf(q) > -1;
    });
    var visible = (showAll || q) ? list : list.slice(0, 48);
    chipsBox.innerHTML = visible.map(function(c){
      return '<a class="code-chip" href="' + courseUrl(c) + '" title="' + c[1].replace(/"/g,'') + '">' + c[0] + '</a>';
    }).join('') || '<span style="color:var(--muted);font-weight:700">No code found for this filter.</span>';
    codeCount.textContent = visible.length + ' codes shown';
    showAllBtn.style.display = (!q && !showAll && list.length > 48) ? '' : 'none';
  }
  codeFilter.addEventListener('input', renderCodes);
  showAllBtn.addEventListener('click', function(){ showAll = true; renderCodes(); });
  renderCodes();
  }

  /* Real STA301 midterm MCQs, lectures 1 to 22 */
  var QUIZ = [
    {q:'Statistics is a science that enables us to draw conclusions on the basis of:', opts:['Personal opinions','Real data collected on a sample basis','Guesswork','Individual feelings'], ans:1, exp:'Statistics works with data collected from a sample, not with personal opinions or guesswork.'},
    {q:'Statistics is also known as:', opts:['Qualitative Analysis','Political Analysis','Quantitative Analysis','Personal Analysis'], ans:2, exp:'Statistics deals with numerical facts, so it is called quantitative analysis.'},
    {q:'Which of the following is a major characteristic of Statistics?', opts:['It deals only with individual cases','It deals with aggregates or large groups of data','It avoids numerical information','It deals only with opinions'], ans:1, exp:'Statistics studies groups of data as a whole, not single cases on their own.'},
    {q:'In Statistics, an observation often means:', opts:['A numerical recording of information','A personal prediction','A random guess','A mathematical formula only'], ans:0, exp:'An observation is the recorded value of a variable, usually a number.'},
    {q:'A characteristic that varies with an individual or an object is called:', opts:['Constant','Variable','Sample','Population'], ans:1, exp:'A variable changes from one person or object to another, while a constant stays the same.'},
    {q:'The given set of all possible values from which a variable takes a value is called:', opts:['Sample','Observation','Domain','Frequency'], ans:2, exp:'The domain lists every value a variable can take.'},
    {q:'A variable that can be expressed numerically is called:', opts:['Qualitative Variable','Quantitative Variable','Nominal Variable','Constant Variable'], ans:1, exp:'Quantitative variables are measured in numbers, such as height, weight or marks.'},
    {q:'Which of the following is an example of a qualitative variable?', opts:['Height','Weight','Eye Colour','Age'], ans:2, exp:'Eye colour is a quality, not a number, so it is a qualitative variable.'},
    {q:'A variable that can take only whole-number values is called:', opts:['Continuous Variable','Discrete Variable','Qualitative Variable','Constant Variable'], ans:1, exp:'A discrete variable takes separate whole values, such as the number of students in a class.'},
    {q:'Which measurement scale is used to classify observations into categories without any particular order?', opts:['Ordinal Scale','Interval Scale','Ratio Scale','Nominal Scale'], ans:3, exp:'A nominal scale only names categories, such as gender or blood group, with no ranking.'}
  ];
  var quizBox = document.getElementById('quizBox');
  if (quizBox) {
  var qi = 0, score = 0, answered = false;
  function renderQuiz(){
    if(qi >= QUIZ.length){
      quizBox.innerHTML =
        '<div class="quiz-score"><span class="badge badge-gold">Real STA301 Midterm MCQs</span>' +
        '<b style="margin-top:16px">' + score + ' / ' + QUIZ.length + '</b>' +
        '<p>' + (score === QUIZ.length ? 'Excellent, all 10 correct!' : 'Keep practicing with the real STA301 midterm MCQs.') + '</p>' +
        '<div class="related-links" style="justify-content:center;margin:0 0 18px"><a href="https://youtu.be/5hFuJ9LujFI">Watch STA301 MCQs Video</a><a href="/past-papers/midterm-pastpapers/">Midterm Past Papers</a></div>' +
        '<button class="btn btn-primary" id="quizRestart" type="button">Try Again</button></div>';
      document.getElementById('quizRestart').addEventListener('click', function(){
        qi = 0; score = 0; renderQuiz();
      });
      return;
    }
    answered = false;
    var item = QUIZ[qi];
    quizBox.innerHTML =
      '<div class="quiz-meta"><span class="badge badge-indigo">Real STA301 Midterm MCQs</span><span class="prog">Question ' + (qi+1) + ' / ' + QUIZ.length + ' · Score: ' + score + '</span></div>' +
      '<div class="quiz-q">' + item.q + '</div>' +
      '<div class="quiz-opts">' + item.opts.map(function(o, i){
        return '<button class="quiz-opt" type="button" data-i="' + i + '"><span class="k">' + 'ABCD'[i] + '</span>' + o + '</button>';
      }).join('') + '</div>' +
      '<div class="quiz-foot"><span class="quiz-msg" id="quizMsg"></span>' +
      '<button class="btn btn-gold" id="quizNext" type="button" style="display:none">' + (qi === QUIZ.length-1 ? 'See Score' : 'Next Question →') + '</button></div>';
    quizBox.querySelectorAll('.quiz-opt').forEach(function(btn){
      btn.addEventListener('click', function(){
        if(answered) return;
        answered = true;
        var picked = parseInt(btn.getAttribute('data-i'), 10);
        var correct = picked === item.ans;
        if(correct) score++;
        quizBox.querySelectorAll('.quiz-opt').forEach(function(b, i){
          b.disabled = true;
          if(i === item.ans) b.classList.add('correct');
          else if(i === picked) b.classList.add('wrong');
        });
        document.getElementById('quizMsg').textContent = (correct ? 'Correct answer! ' : 'Wrong. The correct answer is shown in green. ') + (item.exp || '');
        document.getElementById('quizNext').style.display = '';
      });
    });
    document.getElementById('quizNext').addEventListener('click', function(){ qi++; renderQuiz(); });
  }
  renderQuiz();
  }

  /* GPA / CGPA calculator */
  var GRADES = [['A',4.0],['A-',3.7],['B+',3.3],['B',3.0],['B-',2.7],['C+',2.3],['C',2.0],['C-',1.7],['D+',1.3],['D',1.0],['F',0.0]];
  var rowsBox = document.getElementById('gpaRows');
  if (rowsBox) {
  function gradeOptions(){
    return '<option value="">Grade</option>' + GRADES.map(function(g){
      return '<option value="' + g[1] + '">' + g[0] + ' (' + g[1].toFixed(1) + ')</option>';
    }).join('');
  }
  function addRow(){
    var row = document.createElement('div');
    row.className = 'gpa-row';
    row.innerHTML =
      '<input type="text" placeholder="for example CS101" aria-label="Subject name" />' +
      '<input type="number" class="gpa-credits" min="0" max="6" step="0.5" placeholder="3" aria-label="Credit hours" />' +
      '<select class="gpa-grade" aria-label="Grade">' + gradeOptions() + '</select>' +
      '<button class="gpa-del" type="button" aria-label="Remove subject">×</button>';
    row.querySelector('.gpa-del').addEventListener('click', function(){
      if(rowsBox.children.length > 1) row.remove();
      calcGpa();
    });
    row.querySelectorAll('input,select').forEach(function(el){
      el.addEventListener('input', calcGpa);
      el.addEventListener('change', calcGpa);
    });
    rowsBox.appendChild(row);
  }
  function calcGpa(){
    var points = 0, credits = 0, counted = 0;
    rowsBox.querySelectorAll('.gpa-row').forEach(function(row){
      var cr = parseFloat(row.querySelector('.gpa-credits').value);
      var gr = row.querySelector('.gpa-grade').value;
      if(cr > 0 && gr !== ''){
        points += cr * parseFloat(gr);
        credits += cr;
        counted++;
      }
    });
    var prevCgpa = parseFloat(document.getElementById('prevCgpa').value);
    var prevCredits = parseFloat(document.getElementById('prevCredits').value);
    var lbl = document.getElementById('gpaLbl');
    var val = document.getElementById('gpaValue');
    var detail = document.getElementById('gpaDetail');
    if(!credits){
      lbl.textContent = 'Semester GPA';
      val.textContent = 'N/A';
      detail.innerHTML = 'Enter your grades and credit hours.<br />Your result will appear here.';
      return;
    }
    var semGpa = points / credits;
    if(prevCgpa >= 0 && prevCgpa <= 4 && prevCredits > 0){
      var cgpa = (prevCgpa * prevCredits + points) / (prevCredits + credits);
      lbl.textContent = 'CGPA';
      val.textContent = cgpa.toFixed(2);
      detail.innerHTML = 'Semester GPA: <b>' + semGpa.toFixed(2) + '</b><br />' + counted + ' subjects · ' + credits + ' credit hours';
    } else {
      lbl.textContent = 'Semester GPA';
      val.textContent = semGpa.toFixed(2);
      detail.innerHTML = counted + ' subjects · ' + credits + ' credit hours<br />Enter your previous values for CGPA.';
    }
  }
  document.getElementById('gpaAdd').addEventListener('click', addRow);
  document.getElementById('prevCgpa').addEventListener('input', calcGpa);
  document.getElementById('prevCredits').addEventListener('input', calcGpa);
  addRow(); addRow(); addRow();
  }

  /* Newly added subjects filter */
  var subjectFilter = document.getElementById('subjectFilter');
  if(subjectFilter){
    subjectFilter.addEventListener('input', function(){
      var q = subjectFilter.value.trim().toUpperCase(), shown = 0;
      document.querySelectorAll('#subjectGrid .subject-card').forEach(function(card){
        var match = !q || card.getAttribute('data-code').indexOf(q) > -1;
        card.style.display = match ? '' : 'none';
        if(match) shown++;
      });
      document.getElementById('subjectCount').textContent = shown + ' new subjects shown';
    });
  }


  /* Pro unlock: only SHA-256 hashes of valid codes are kept here, never a code itself.
     This is a simple client-side unlock for this preview, not bank-grade security. */
  var PRO_CODE_HASHES = ["4f71af5216548e42c83963c93955e6f0a93bb0c3d42a92cf7b7cae7636f655ee", "0f2ee8c077bc462886c427959fc3c5937edb88c1381c0493c2d37ef490fbdee9"];
  var proUnlocked = false;
  /* Pro paper file map: listings are visible to everyone (and to Google) but the
     PDF URLs are kept here in JS, never in the page HTML. A Download button only
     gets its real PDF link after a valid Pro code unlocks it. */
  var PRO_PDF_MAP = {
    "9th-english-2026": "/classes/9th/past-papers/9th-english-2026.pdf",
    "9th-urdu-2026": "/classes/9th/past-papers/9th-urdu-2026.pdf",
    "9th-mathematics-2026": "/classes/9th/past-papers/9th-mathematics-2026.pdf",
    "9th-physics-2026": "/classes/9th/past-papers/9th-physics-2026.pdf",
    "9th-chemistry-2026": "/classes/9th/past-papers/9th-chemistry-2026.pdf",
    "9th-biology-2026": "/classes/9th/past-papers/9th-biology-2026.pdf",
    "9th-pakistan-studies-2024": "/classes/9th/past-papers/9th-pakistan-studies-2024.pdf",
    "9th-islamiat-2026": "/classes/9th/past-papers/9th-islamiat-2026.pdf",
    "10th-english-2025": "/classes/10th/past-papers/10th-english-2025.pdf",
    "10th-urdu-2025": "/classes/10th/past-papers/10th-urdu-2025.pdf",
    "10th-mathematics-2025": "/classes/10th/past-papers/10th-mathematics-2025.pdf",
    "10th-physics-2025": "/classes/10th/past-papers/10th-physics-2025.pdf",
    "10th-chemistry-2025": "/classes/10th/past-papers/10th-chemistry-2025.pdf",
    "10th-biology-2025": "/classes/10th/past-papers/10th-biology-2025.pdf",
    "10th-pakistan-studies-2025": "/classes/10th/past-papers/10th-pakistan-studies-2025.pdf",
    "10th-islamiat-2025": "/classes/10th/past-papers/10th-islamiat-2025.pdf",
    "11th-english-2026": "/classes/11th/past-papers/11th-english-2026.pdf",
    "11th-urdu-2026": "/classes/11th/past-papers/11th-urdu-2026.pdf",
    "11th-mathematics-2024": "/classes/11th/past-papers/11th-mathematics-2024.pdf",
    "11th-physics-2024": "/classes/11th/past-papers/11th-physics-2024.pdf",
    "11th-chemistry-2024": "/classes/11th/past-papers/11th-chemistry-2024.pdf",
    "11th-biology-2024": "/classes/11th/past-papers/11th-biology-2024.pdf",
    "11th-computer-science-2024": "/classes/11th/past-papers/11th-computer-science-2024.pdf",
    "12th-english-2025": "/classes/12th/past-papers/12th-english-2025.pdf",
    "12th-urdu-2025": "/classes/12th/past-papers/12th-urdu-2025.pdf",
    "12th-mathematics-2024": "/classes/12th/past-papers/12th-mathematics-2024.pdf",
    "12th-physics-2025": "/classes/12th/past-papers/12th-physics-2025.pdf",
    "12th-chemistry-2025": "/classes/12th/past-papers/12th-chemistry-2025.pdf",
    "12th-biology-2024": "/classes/12th/past-papers/12th-biology-2024.pdf",
    "12th-computer-science-2024": "/classes/12th/past-papers/12th-computer-science-2024.pdf"
  };
  function sha256Hex(text){
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function(buf){
      return Array.prototype.map.call(new Uint8Array(buf), function(b){
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    });
  }
  var unlockForm = document.getElementById('unlockForm');
  if (unlockForm) unlockForm.addEventListener('submit', function(e){
    e.preventDefault();
    var code = document.getElementById('unlockCode').value.trim().toUpperCase();
    var msg = document.getElementById('unlockMsg');
    sha256Hex(code).then(function(hash){
    var valid = PRO_CODE_HASHES.indexOf(hash) > -1;
    if(valid){
      proUnlocked = true;
      var lib = document.getElementById('proLibrary');
      lib.classList.remove('locked');
      lib.querySelector('.pro-content').removeAttribute('aria-hidden');
      /* Reveal the real PDF links now that Pro is unlocked. */
      document.querySelectorAll('.pro-download').forEach(function(btn){
        var url = PRO_PDF_MAP[btn.getAttribute('data-paper')];
        if(url) btn.setAttribute('href', url);
      });
      msg.className = 'unlock-msg ok';
      msg.textContent = 'Pro unlocked. Your Pro library is open below.';
      lib.scrollIntoView({behavior:'smooth', block:'start'});
    } else {
      msg.className = 'unlock-msg err';
      msg.innerHTML = 'That code did not work. Please check the code and try again, or contact WhatsApp support at <a href="https://wa.me/923078757000" style="color:var(--primary)">wa.me/923078757000</a>.';
    }
    }).catch(function(){
      msg.className = 'unlock-msg err';
      msg.innerHTML = 'That code did not work. Please check the code and try again, or contact WhatsApp support at <a href="https://wa.me/923078757000" style="color:var(--primary)">wa.me/923078757000</a>.';
    });
  });
  /* Pro paper downloads: the listing is visible to everyone, but a Download
     click stays locked until a valid Pro code unlocks it. */
  var proLib = document.getElementById('proLibrary');
  if (proLib) proLib.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('.pro-download') : null;
    if(!btn) return;
    if(proUnlocked) return; /* href already set to the real PDF by the unlock handler */
    e.preventDefault();
    var panel = document.getElementById('pro-unlock');
    if(panel) panel.scrollIntoView({behavior:'smooth', block:'start'});
    var codeInput = document.getElementById('unlockCode');
    if(codeInput) codeInput.focus({preventScroll:true});
    var msg = document.getElementById('unlockMsg');
    if(msg){ msg.className = 'unlock-msg err'; msg.textContent = 'This past paper is Pro. Enter your Pro code below to download it.'; }
  });
  var copyBtn = document.getElementById('copyEasypaisa');
  if (copyBtn) copyBtn.addEventListener('click', function(){
    var num = document.getElementById('easypaisaNum').textContent.trim();
    var done = function(){ document.getElementById('copyMsg').textContent = 'Copied.'; };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(num).then(done, done);
    } else { done(); }
  });

  /* Demo preview for every subject: real study files, real past-paper links,
     real STA301 MCQs, and a video only where a verified video exists. */
  var SUBJECT_VIDEOS = {
    "CS101":[["CS101 1 Hour Guide","https://youtu.be/gKNzXaYBXUk"],["CS101 30 Minute Guide","https://youtu.be/tXj66pbo-3U"]],
    "CS204":[["Watch CS204 Video","https://youtu.be/CXRTuHC74hs"]],
    "STA301":[["STA301 1 Hour Guide","https://youtu.be/8am5HwNNXDM"],["STA301 MCQs Video","https://youtu.be/5hFuJ9LujFI"]],
    "ENG101":[["Watch ENG101 Video","https://youtu.be/uUWVfPrAf-8"]],
    "PHY101":[["Watch PHY101 Video","https://youtu.be/iZAdJyy4KFQ"]],
    "MTH101":[["Watch MTH101 Video","https://youtu.be/-VKT-qWXxFo"]],
    "MGT101":[["Watch MGT101 Video","https://youtu.be/8dVb9a1QnfY"]],
    "MGT301":[["Watch MGT301 Video","https://youtu.be/PECd0T7KP5k"]],
    "ISL202":[["ISL202 Islamic Studies Video","https://youtu.be/pZy6Wat0PJ0"]],
    "PAK301":[["Watch PAK301 Video","https://youtu.be/7MQt_x363NY"]],
    "SOC101":[["Watch SOC101 Video","https://youtu.be/iIXkTwgJq1Q"]],
    "ACC501":[["Watch ACC501 Video","https://youtu.be/2BKRne2HOV4"]],
    "EDU101":[["Watch EDU101 Video","https://youtu.be/UG9II9dusZE"]],
    "ENG301":[["Watch ENG301 Video","https://youtu.be/n8UEKRlRtw8"]]
  };
  var SUBJECT_NAMES = {
    "ISL202":"Islamic Studies"
  };
  var demoSelect = document.getElementById('demoSubject');
  if (demoSelect) {
  var demoCodes = [];
  COURSES.forEach(function(c){ if(demoCodes.indexOf(c[0]) === -1) demoCodes.push(c[0]); });
  ["PHY101","SOC101","ACC501","EDU101"].forEach(function(code){
    if(demoCodes.indexOf(code) === -1) demoCodes.push(code);
  });
  demoCodes.sort();
  function courseName(code){
    if(SUBJECT_NAMES[code]) return SUBJECT_NAMES[code];
    var course = COURSES.filter(function(c){ return c[0] === code; })[0];
    if(course && course[1] && course[1] !== 'Newly added subject') return course[1];
    return '';
  }
  demoSelect.innerHTML = demoCodes.map(function(code){
    var name = courseName(code);
    return '<option value="' + code + '"' + (code === 'CS101' ? ' selected' : '') + '>' + code + (name ? ' ' + name : '') + '</option>';
  }).join('');
  function renderDemo(){
    var code = demoSelect.value;
    var course = COURSES.filter(function(c){ return c[0] === code; })[0] || [code, code];
    var name = courseName(code);
    var title = code + (name ? ' ' + name : '');
    var boxes = '';
    if(code === 'STA301'){
      boxes += '<div class="demo-box"><h4>Real STA301 Midterm MCQs</h4>' +
        '<p><span class="badge badge-gold">Real STA301 midterm MCQs</span></p>' +
        '<ul style="margin-top:11px">' + QUIZ.slice(0, 3).map(function(item){
          return '<li>' + item.q + '<br /><span class="answer">Correct answer: ' + 'ABCD'[item.ans] + '. ' + item.opts[item.ans] + '</span></li>';
        }).join('') + '</ul>' +
        '<div class="related-links"><a href="#mcqs">Practice All 10 MCQs</a><a href="https://youtu.be/5hFuJ9LujFI">STA301 MCQs Video</a></div></div>';
    }
    var fileText, fileLinks;
    if(course[2]){
      fileText = 'Real study files for ' + title + ', plus the highlighted handouts for quick revision.';
      fileLinks = '<a href="' + course[2] + '">Open ' + code + ' Files</a>' +
        '<a href="/handout-notes/highlight-handout/">Highlighted Handouts</a>';
    } else {
      fileText = 'Real study files for ' + title + '. Open the handouts page and the highlighted handouts for this subject.';
      fileLinks = '<a href="/handout-notes/handout/">Open Handouts Page</a>' +
        '<a href="/handout-notes/highlight-handout/">Highlighted Handouts</a>';
    }
    boxes += '<div class="demo-box"><h4>' + title + ' Study Files</h4>' +
      '<p>' + fileText + '</p>' +
      '<div class="related-links">' + fileLinks + '</div></div>';
    boxes += '<div class="demo-box"><h4>' + title + ' Past Papers</h4>' +
      '<p>Real past-paper collections and preparation videos on this site: midterm past papers with 225 files and finalterm past papers with 282 files.</p>' +
      '<div class="related-links"><a href="/past-papers/midterm-pastpapers/">Midterm Past Papers</a>' +
      '<a href="/past-papers/finalterm-pastpapers/">Finalterm Past Papers</a>' +
      '<a href="/past-papers/midterm-Preparation-video/">Midterm Preparation Videos</a>' +
      '<a href="/past-papers/finalterm-Preparation-video/">Finalterm Preparation Videos</a>' +
      '<a href="/midterm-revision/">Midterm Revision Hub</a></div></div>';
    var videos = SUBJECT_VIDEOS[code];
    if(videos && videos.length){
      boxes += '<div class="demo-box"><h4>' + title + ' Video</h4>' +
        '<p>Verified video from the VU Edu Tech YouTube channel for this subject.</p>' +
        '<div class="related-links">' + videos.map(function(v){
          return '<a href="' + v[1] + '">' + v[0] + '</a>';
        }).join('') + '<a href="#videos">All Videos</a></div></div>';
    }
    document.getElementById('demoPanel').innerHTML = boxes;
  }
  demoSelect.addEventListener('change', renderDemo);
  renderDemo();
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function(){
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();

/* Hide the floating WhatsApp button and the Tawk.to chat bubble while the
   footer is in view, so they never cover footer links. Shown again as soon
   as the footer leaves the viewport. Null-guarded; never throws. */
(function(){
  var footer = document.querySelector('footer');
  var waFloat = document.querySelector('.whatsapp-float');
  if(!footer || !waFloat) return;
  function footerInView(){
    var r = footer.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }
  function applyState(){
    var hide = footerInView();
    waFloat.classList.toggle('wa-hidden', hide);
    try{
      var T = window.Tawk_API;
      if(T && typeof T.hideWidget === 'function' && typeof T.showWidget === 'function'){
        if(hide){ T.hideWidget(); } else { T.showWidget(); }
      }
    }catch(e){}
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(){ applyState(); }, {threshold: 0}).observe(footer);
  } else {
    window.addEventListener('scroll', applyState, {passive: true});
    window.addEventListener('resize', applyState);
    applyState();
  }
  /* Re-apply once Tawk finishes loading, in case it loads after this runs */
  try{
    var T2 = window.Tawk_API;
    if(T2 && typeof T2 === 'object'){
      var prev = T2.onLoad;
      T2.onLoad = function(){
        if(typeof prev === 'function'){ try{ prev(); }catch(e){} }
        applyState();
      };
    }
  }catch(e){}
})();
