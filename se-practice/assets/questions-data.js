/* Software Engineering — questions, grouped by lab.
   The questions page reads this array; adding a quiz later means pushing one object here and nothing else.
   Each entry: { id, tab, title, meta, mcq:[], tf:[], essay:[] }.
   mcq carries { id, q, o:[...], a:index, why, ow:[...], ctx, part, img } where ow is the explanation of
   each option in turn, ctx is the case or source line the question is about, and img is a diagram.
   essay carries { id, q, steps:[...], ans, note }. Math helpers MX(), AU(), FR(), M() are available below. */
window.SE_DOCS = window.SE_DOCS || [];
window.SE_DOCS.push(...[
 {
  "id": "lab-5",
  "tab": "Lab 5",
  "title": "Lab 5 &middot; Process models: case studies",
  "meta": "7 case studies &middot; multiple choice",
  "mcq": [
   {
    "id": "l5q1",
    "q": "Which process model is the most suitable?",
    "o": [
     "Waterfall",
     "Prototyping",
     "Agile",
     "Spiral",
     "V-Model"
    ],
    "a": 2,
    "why": "The requirements are unclear and will change, the company wants working features quickly, and the product improves from user feedback. Agile delivers small working releases and adapts to change.",
    "ow": [
     "Waterfall needs complete, stable requirements before design starts. Here the client is not sure about the requirements and expects many changes, and every change in waterfall means going back to redo approved documents. Waterfall also delivers nothing until the end, but the company wants working features quickly.",
     "Close, but not the best answer. A prototype would help the client discover the requirements, but a prototype is a quick trial model that is usually thrown away. The case asks to release working features to real users and keep improving them, which is what agile does.",
     "The requirements are unclear and will change, the company wants working features quickly, and the product improves from user feedback. Agile delivers small working releases and adapts to change.",
     "Spiral is for large, high-risk projects where risks are analyzed formally before every loop. A startup food app is not safety-critical, and long risk-analysis loops would slow down the quick releases the company wants.",
     "The V-model is a plan-driven model for safety-critical systems with stable requirements. Here the requirements are unclear and changing, and nothing in the case is safety-critical."
    ],
    "ctx": "<b>A Food Delivery App</b><br>A startup company wants to develop a mobile food delivery application. The client is <b>not sure about all the requirements</b> yet and expects <b>many changes</b> during development. The company wants to <b>release working features quickly</b> and improve them based on <b>user feedback</b>.",
    "part": "Case studies"
   },
   {
    "id": "l5q2",
    "q": "Which process model is the most suitable?",
    "o": [
     "Agile",
     "Waterfall",
     "Incremental",
     "V-Model",
     "Prototyping"
    ],
    "a": 1,
    "why": "The requirements are clear and stable, documentation is very important, and each phase must be approved before the next one starts. These are exactly the features of waterfall.",
    "ow": [
     "Agile keeps documentation to a minimum and plans a little at a time. This case says the requirements are already clear, documentation is very important, and every phase needs a formal approval: the opposite of agile.",
     "The requirements are clear and stable, documentation is very important, and each phase must be approved before the next one starts. These are exactly the features of waterfall.",
     "Incremental delivery helps when requirements change or users need early parts of the system. Here the requirements are fully defined, and the strict approval stages mean each phase must be complete before the next one starts.",
     "Close, but not the best answer. The V-model is also plan-driven and documented, but its main strength is a matching test phase for every design phase, which suits safety-critical systems. The clues here are clear requirements, documents and approvals between phases, which point to waterfall.",
     "Prototyping is used when users do not know what they want. Here the requirements are clearly defined, so there is nothing to discover with a prototype."
    ],
    "ctx": "<b>A National ID Management System</b><br>A government organization plans to build a national ID management system. The requirements are <b>clearly defined</b>, <b>documentation is very important</b>, and the system must go through <b>strict approval stages before moving to the next phase</b>.",
    "part": "Case studies"
   },
   {
    "id": "l5q3",
    "q": "Which process model is the most suitable?",
    "o": [
     "Prototyping",
     "Waterfall",
     "Spiral",
     "Agile",
     "V-Model"
    ],
    "a": 2,
    "why": "The system is safety-critical and the case says risks must be analyzed before implementation. Every loop of the spiral model starts with risk analysis, then develops and tests a part.",
    "ow": [
     "A quick prototype is built fast and is not designed for reliability. A medical device must be highly reliable and thoroughly tested, and its risks must be analyzed before implementation, not discovered by trial.",
     "Close, but not the best answer. Waterfall is plan-driven and well documented, which helps. But it has no explicit risk analysis, and testing comes only near the end. The case says risks must be analyzed before implementation, which is the core of the spiral model.",
     "The system is safety-critical and the case says risks must be analyzed before implementation. Every loop of the spiral model starts with risk analysis, then develops and tests a part.",
     "Agile starts coding early with little up-front design and little documentation. A safety-critical medical system needs careful analysis before implementation and full documentation for safety approval.",
     "The V-model gives strong verification and validation: every design level has a matching test level, which fits a highly reliable, thoroughly tested medical system. Spiral is the main answer because the case stresses risk analysis."
    ],
    "ctx": "<b>A Medical Device System</b><br>A software company is developing a <b>safety-critical system for a medical device</b>. The system must be <b>highly reliable</b>, <b>thoroughly tested</b>, and <b>risks must be carefully analyzed before implementation</b>.",
    "part": "Case studies"
   },
   {
    "id": "l5q4",
    "q": "Suggest the most appropriate process model and explain it according to the type of system.",
    "o": [
     "Agile",
     "V-Model",
     "Spiral",
     "Prototyping",
     "Waterfall"
    ],
    "a": 1,
    "why": "ABS is safety-critical embedded software. The V-model plans a test level for every design level, giving the strict verification and validation it needs.",
    "ow": [
     "An antilock braking system is safety-critical: a software error can cause an accident. It needs complete analysis before implementation and documented verification, not short iterations with little documentation.",
     "ABS is safety-critical embedded software. The V-model plans a test level for every design level, giving the strict verification and validation it needs.",
     "Spiral analyzes the risks in every loop, which suits a safety-critical system. The main answer is a plan-driven model: waterfall or V-model.",
     "A quick prototype of braking control is not reliable enough to become the real system. The requirements of ABS are known in advance, and there is no user interface to explore.",
     "ABS needs complete analysis and design before implementation, so a plan-driven model such as waterfall fits. This is the textbook answer: plan-driven, with careful analysis."
    ],
    "ctx": "<b>Antilock Braking System</b><br>A system to <b>control antilock braking</b> <b>in a car</b>.",
    "part": "Case studies"
   },
   {
    "id": "l5q5",
    "q": "Suggest the most appropriate process model and explain it according to the type of system.",
    "o": [
     "Waterfall",
     "Incremental",
     "V-Model",
     "Agile",
     "Prototyping"
    ],
    "a": 1,
    "why": "The requirements will become clear only as users try the system, so building it in increments lets each one improve on the last. Prototyping the user interface fits inside each increment.",
    "ow": [
     "Virtual reality is new technology; nobody knows the exact requirements in advance. Waterfall freezes the requirements at the start, so every new idea from the users becomes a costly change.",
     "The requirements will become clear only as users try the system, so building it in increments lets each one improve on the last. Prototyping the user interface fits inside each increment.",
     "The V-model needs stable requirements and is used for safety-critical systems. A VR maintenance tool is not safety-critical, and its requirements will change.",
     "Short iterations with user feedback suit a new system whose requirements will change. Prototyping the VR interface fits inside the iterations.",
     "Good for the user interface. But a prototype alone does not deliver the full system; the main answer is incremental or agile development, using prototypes for the VR interface."
    ],
    "ctx": "<b>Virtual Reality System</b><br>A <b>virtual reality</b> system to <b>support software maintenance</b>.",
    "part": "Case studies"
   },
   {
    "id": "l5q6",
    "q": "Suggest the most appropriate process model and explain it according to the type of system.",
    "o": [
     "Prototyping",
     "Waterfall",
     "Agile",
     "Reuse-based",
     "Spiral"
    ],
    "a": 1,
    "why": "The requirements are well known because the system replaces an existing one, and accounting needs accuracy and full documentation, so the work can be planned in advance.",
    "ow": [
     "Users already know what they need from the old system, so there is nothing important to discover with a prototype.",
     "The requirements are well known because the system replaces an existing one, and accounting needs accuracy and full documentation, so the work can be planned in advance.",
     "The requirements are already known from the existing system, and an accounting system needs full documentation and accuracy checks. There is no reason to discover the requirements step by step.",
     "This is the textbook answer. Accounting is a common type of system: standard packages exist that can be configured, and the system must work with other existing university systems.",
     "Spiral suits large, new, high-risk projects. Replacing a known accounting system is a well-understood problem, so repeated risk-analysis loops are not needed."
    ],
    "ctx": "<b>University Accounting System</b><br>A <b>university accounting system</b> that <b>replaces an existing system</b>.",
    "part": "Case studies"
   },
   {
    "id": "l5q7",
    "q": "Suggest the most appropriate process model and explain it according to the type of system.",
    "o": [
     "V-Model",
     "Incremental",
     "Waterfall",
     "Prototyping",
     "Agile"
    ],
    "a": 1,
    "why": "The system has a complex interactive interface, and its requirements will change as users gain experience with it, so it is delivered in increments with the interface prototyped.",
    "ow": [
     "The V-model fits safety-critical systems with stable requirements. A travel planner is not safety-critical, and its requirements will change as users try it.",
     "The system has a complex interactive interface, and its requirements will change as users gain experience with it, so it is delivered in increments with the interface prototyped.",
     "The interface is complex and users will discover what they need only by using it. Waterfall fixes the requirements first and delivers at the end, so the changes come too late.",
     "Good for the interface: a prototype helps users shape the planning screens. But the system is still built step by step, so incremental is the main answer.",
     "Short iterations with user feedback suit an interactive system whose requirements will change. Incremental with interface prototyping is the main answer."
    ],
    "ctx": "<b>Interactive Travel Planning System</b><br>An <b>interactive</b> travel planning system that helps users plan journeys with the <b>lowest environmental impact</b>.",
    "part": "Case studies"
   }
  ],
  "tf": [],
  "essay": []
 },
 {
  "id": "lab-6",
  "tab": "Lab 6",
  "title": "Lab 6 &middot; Requirements",
  "meta": "21 questions &middot; multiple choice",
  "mcq": [
   {
    "id": "l6q1",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 0,
    "why": "It describes a service: the waiter uses the system to enter an order. Remove it and the system loses a function.",
    "ow": [
     "It describes a service: the waiter uses the system to enter an order. Remove it and the system loses a function.",
     "It says nothing about speed, security or quality. It is something the system does for the waiter, so it is functional."
    ],
    "ctx": "<b>Orjwa restaurant</b> &middot; \"The waiter shall enter the order of a table into the system.\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q2",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 1,
    "why": "It is a performance requirement: it measures how fast the function works (3 seconds), not what the function is.",
    "ow": [
     "Sending orders to the kitchen is the function (it is a separate FR). This sentence adds how fast it must happen: that is a quality, so it is non-functional.",
     "It is a performance requirement: it measures how fast the function works (3 seconds), not what the function is."
    ],
    "ctx": "<b>Orjwa restaurant</b> &middot; \"A new order shall appear on the kitchen screen within 3 seconds.\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q3",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 1,
    "why": "It is a security requirement. If it is removed the customer can still pay, but less safely.",
    "ow": [
     "Paying is the function. HTTPS describes how safely the data is sent, which is a security quality of the whole system.",
     "It is a security requirement. If it is removed the customer can still pay, but less safely."
    ],
    "ctx": "<b>Online shopping portal</b> &middot; \"Payment information must be sent over secure communication (HTTPS).\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q4",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 0,
    "why": "It is a service the doctor uses. It has an actor (doctor), a clear verb (prescribe) and an object.",
    "ow": [
     "It is a service the doctor uses. It has an actor (doctor), a clear verb (prescribe) and an object.",
     "There is no quality or constraint here (no speed, security, usability). It is something the doctor does with the system."
    ],
    "ctx": "<b>Hospital system</b> &middot; \"The doctor can prescribe treatments or medications.\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q5",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 1,
    "why": "It is a security requirement: it restricts access to private data. The functions (view and update records) are written separately.",
    "ow": [
     "It looks like a function because it mentions doctors and records. But viewing and updating records are the functions; this sentence limits who may access them, which is a security constraint.",
     "It is a security requirement: it restricts access to private data. The functions (view and update records) are written separately."
    ],
    "ctx": "<b>Hospital system</b> &middot; \"Patient medical records shall be accessible only to authorized doctors.\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q6",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 0,
    "why": "It is a service the system performs by itself. A functional requirement can start with \"The system shall\" and have no human actor.",
    "ow": [
     "It is a service the system performs by itself. A functional requirement can start with \"The system shall\" and have no human actor.",
     "Nothing here is about quality. Recording late returns and applying penalties is a behavior of the system, so it is functional."
    ],
    "ctx": "<b>Library system</b> &middot; \"The system shall record a late return and apply a penalty.\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q7",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 1,
    "why": "It is an availability requirement. It does not add a new service; it says when the existing services must work.",
    "ow": [
     "Booking is the function. \"24 hours a day\" describes when the system must be working: that is availability, a quality.",
     "It is an availability requirement. It does not add a new service; it says when the existing services must work."
    ],
    "ctx": "<b>Hospital system</b> &middot; \"The system shall be available 24 hours a day for booking appointments.\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q8",
    "q": "Is this requirement functional or non-functional?",
    "o": [
     "Functional",
     "Non-functional"
    ],
    "a": 1,
    "why": "It is a constraint on the development (technology). Constraints are non-functional requirements.",
    "ow": [
     "It starts with \"The system shall\", but it gives no service to any user. It limits how the system is built.",
     "It is a constraint on the development (technology). Constraints are non-functional requirements."
    ],
    "ctx": "<b>CLBS</b> &middot; \"The system shall be built as a web application with a MySQL database.\"",
    "part": "Part A: FR or NFR?"
   },
   {
    "id": "l6q9",
    "q": "Which type of non-functional requirement is this?",
    "o": [
     "Performance",
     "Usability",
     "Reliability",
     "Maintainability"
    ],
    "a": 1,
    "why": "Training time and errors per day are the usual measures of ease of use.",
    "ow": [
     "Performance is about speed and load (response time, users at once). This sentence measures how easy the system is to learn and use.",
     "Training time and errors per day are the usual measures of ease of use.",
     "Reliability is about the system working without failures. Here the errors are made by the users, not by the system.",
     "Maintainability is about how easy it is to change the system, not how easy it is to use."
    ],
    "ctx": "<b>Orjwa restaurant</b> &middot; \"Experienced users shall be able to use all the system functions after two hours of training, with no more than two errors per day.\"",
    "part": "Part B: Which NFR type?"
   },
   {
    "id": "l6q10",
    "q": "Which type of non-functional requirement is this?",
    "o": [
     "Availability",
     "Reliability",
     "Security",
     "Usability"
    ],
    "a": 1,
    "why": "It makes sure a failure (a broken connection) does not lose the order.",
    "ow": [
     "Close: both deal with failures. But availability is the percentage of time the system works; this sentence says no data is lost when a failure happens, which is reliability.",
     "It makes sure a failure (a broken connection) does not lose the order.",
     "Nothing here is about who can access what. It is about surviving a failure.",
     "It is not about how easy the screens are; it is about not losing data."
    ],
    "ctx": "<b>Orjwa restaurant</b> &middot; \"If the connection between a terminal and the system breaks before an order is confirmed or cancelled, the waiter can recover the incomplete order.\"",
    "part": "Part B: Which NFR type?"
   },
   {
    "id": "l6q11",
    "q": "Which type of non-functional requirement is this?",
    "o": [
     "Performance",
     "Scalability",
     "Availability",
     "Compatibility"
    ],
    "a": 1,
    "why": "It is about growth: more customers and more products in the future.",
    "ow": [
     "Close: more users affects speed. But the key word is \"increasing\": the system must grow, which is scalability.",
     "It is about growth: more customers and more products in the future.",
     "Availability is about when the system works (for example 24/7), not how much it can grow.",
     "Compatibility is about browsers and devices, not the number of users."
    ],
    "ctx": "<b>Online shopping portal</b> &middot; \"The system should be able to handle an increasing number of customers and products.\"",
    "part": "Part B: Which NFR type?"
   },
   {
    "id": "l6q12",
    "q": "Which type of non-functional requirement is this?",
    "o": [
     "Usability",
     "Compatibility",
     "Scalability",
     "Performance"
    ],
    "a": 1,
    "why": "It lists the browsers and devices the system must run on.",
    "ow": [
     "It is not about how easy the portal is, but about where it can run.",
     "It lists the browsers and devices the system must run on.",
     "Scalability is about growth in users or data, not about devices.",
     "No speed or load is mentioned."
    ],
    "ctx": "<b>Online shopping portal</b> &middot; \"The portal should work on different web browsers and devices (desktop, tablet, mobile).\"",
    "part": "Part B: Which NFR type?"
   },
   {
    "id": "l6q13",
    "q": "Which type of non-functional requirement is this?",
    "o": [
     "Reliability",
     "Maintainability",
     "Security",
     "Usability"
    ],
    "a": 2,
    "why": "Encryption protects data from people who should not read it.",
    "ow": [
     "Encryption does not stop the system from failing; it stops others from reading the data.",
     "It has nothing to do with changing the system later.",
     "Encryption protects data from people who should not read it.",
     "The user does not even see encryption; it is about protection, not ease of use."
    ],
    "ctx": "<b>Hospital system</b> &middot; \"The system shall encrypt sensitive data such as passwords.\"",
    "part": "Part B: Which NFR type?"
   },
   {
    "id": "l6q14",
    "q": "Which is the best non-functional requirement?",
    "o": [
     "\"Searching shall be fast.\"",
     "\"Search results shall appear within 2 seconds for 500 users at the same time.\"",
     "\"The system shall use a fast database server.\"",
     "\"Searching should be as fast as possible.\""
    ],
    "a": 1,
    "why": "It has numbers and units (2 seconds, 500 users), so a load test can check it.",
    "ow": [
     "\"Fast\" has no number or unit. Nobody can test it, so the team and the customer will disagree later.",
     "It has numbers and units (2 seconds, 500 users), so a load test can check it.",
     "This is a design decision about how to build the system, not a measurable requirement.",
     "\"As fast as possible\" cannot be tested: there is no target to pass or fail."
    ],
    "ctx": "<b>Library system</b> &middot; The team wants a performance requirement for searching books.",
    "part": "Part C: Make it measurable"
   },
   {
    "id": "l6q15",
    "q": "Which is the best non-functional requirement?",
    "o": [
     "\"The system shall be user-friendly.\"",
     "\"The system shall have big, colored buttons.\"",
     "\"After 2 hours of training, a waiter shall make no more than 2 errors per day.\"",
     "\"Waiters shall like the system.\""
    ],
    "a": 2,
    "why": "Training time and errors per day can be measured in a test with real waiters.",
    "ow": [
     "\"User-friendly\" is vague. What one person finds easy another finds hard; it cannot be tested.",
     "This is a design choice for the interface, not a measurable requirement.",
     "Training time and errors per day can be measured in a test with real waiters.",
     "Liking is an opinion with no number, so it cannot be checked."
    ],
    "ctx": "<b>Orjwa restaurant</b> &middot; The manager wants the system to be easy for waiters.",
    "part": "Part C: Make it measurable"
   },
   {
    "id": "l6q16",
    "q": "Which is the best non-functional requirement?",
    "o": [
     "\"The system shall always be available.\"",
     "\"The server shall never crash.\"",
     "\"The system shall be available 24 hours a day.\"",
     "\"The system shall be available 99.5% of the time, except maintenance on Fridays from 2 to 4 am.\""
    ],
    "a": 3,
    "why": "It gives a percentage that can be measured, and a planned maintenance window.",
    "ow": [
     "\"Always\" means 100%, which no real system can promise, and it gives no time for maintenance.",
     "Impossible to guarantee and impossible to test: you can never prove something will never happen.",
     "Close: it is clearer than \"always\". But it still promises 100% with no time for maintenance; a percentage is more realistic.",
     "It gives a percentage that can be measured, and a planned maintenance window."
    ],
    "ctx": "<b>Hospital system</b> &middot; The hospital needs the booking service to be working most of the time.",
    "part": "Part C: Make it measurable"
   },
   {
    "id": "l6q17",
    "q": "Which one is NOT an actor of the Orjwa restaurant system?",
    "o": [
     "Waiter",
     "Kitchen staff",
     "Diner",
     "Management"
    ],
    "a": 2,
    "why": "The diner talks to the waiter and never touches the system. Being in the story does not make someone an actor.",
    "ow": [
     "The waiter enters orders, prints bills and enters payments: he uses the system directly.",
     "Kitchen staff see the dish orders on their screen and confirm preparation: they use the system.",
     "The diner talks to the waiter and never touches the system. Being in the story does not make someone an actor.",
     "The management gives discounts and views statistics through the system."
    ],
    "ctx": "<b>Orjwa restaurant</b> &middot; Waiter, kitchen staff, management, diner.",
    "part": "Part D: Actors and writing"
   },
   {
    "id": "l6q18",
    "q": "Which actor does this requirement belong to?",
    "o": [
     "Patient",
     "Hospital (billing) staff",
     "Doctor",
     "Administrator"
    ],
    "a": 1,
    "why": "The case names the hospital staff as the users who record billing information.",
    "ow": [
     "The patient receives the services, but the case says the staff record the billing.",
     "The case names the hospital staff as the users who record billing information.",
     "Doctors manage schedules, records, diagnoses and prescriptions, not billing.",
     "Close: the administrator manages the system. But the case gives billing to the hospital staff, a separate actor."
    ],
    "ctx": "<b>Hospital system</b> &middot; \"The system should allow hospital staff to record billing information for patient services.\"",
    "part": "Part D: Actors and writing"
   },
   {
    "id": "l6q19",
    "q": "Who is the actor of \"approve user registrations\"?",
    "o": [
     "Student",
     "Librarian",
     "Faculty member",
     "The system"
    ],
    "a": 1,
    "why": "The case says the librarian acts as the system administrator and approves registrations.",
    "ow": [
     "Students register, but they cannot approve their own registration.",
     "The case says the librarian acts as the system administrator and approves registrations.",
     "Faculty members are library users like students; they do not approve registrations.",
     "The approval is a decision made by a person (the librarian), not done automatically."
    ],
    "ctx": "<b>Library system</b> &middot; \"The librarian can also approve user registrations.\"",
    "part": "Part D: Actors and writing"
   },
   {
    "id": "l6q20",
    "q": "Which one is a USER requirement (not a system requirement)?",
    "o": [
     "\"The system shall stop booking when the session has no free seats.\"",
     "\"A student can book a seat in a lab session.\"",
     "\"Sessions shall load in under 2 seconds.\"",
     "\"The system shall store bookings in a MySQL database.\""
    ],
    "a": 1,
    "why": "It is written in simple words from the user's point of view: what the student can do.",
    "ow": [
     "\"The system shall\" with an exact rule is a system requirement, written for developers and testers.",
     "It is written in simple words from the user's point of view: what the student can do.",
     "This is a non-functional (performance) requirement.",
     "This is a constraint on how to build the system, not a user requirement."
    ],
    "ctx": "<b>CLBS</b> &middot; Four sentences from the CLBS requirements.",
    "part": "Part D: Actors and writing"
   },
   {
    "id": "l6q21",
    "q": "Which one should be split into more than one requirement?",
    "o": [
     "\"The customer can add an item to the shopping cart.\"",
     "\"The customer can view the cart, edit it and pay for it.\"",
     "\"The administrator can add new items.\"",
     "\"The system shall authenticate customers before giving access.\""
    ],
    "a": 1,
    "why": "It holds three functions (view, edit, pay). Each one needs its own ID so it can be tested on its own.",
    "ow": [
     "One actor, one verb, one function: this one is fine.",
     "It holds three functions (view, edit, pay). Each one needs its own ID so it can be tested on its own.",
     "One function: this one is fine.",
     "One function: this one is fine."
    ],
    "ctx": "<b>Online shopping portal</b> &middot; Four functional requirements written by a student.",
    "part": "Part D: Actors and writing"
   }
  ],
  "tf": [],
  "essay": []
 },
 {
  "id": "lab-7",
  "tab": "Lab 7",
  "title": "Lab 7 &middot; Use cases",
  "meta": "20 questions &middot; multiple choice",
  "mcq": [
   {
    "id": "l7q1",
    "q": "Where are the actors drawn?",
    "o": [
     "Inside the system boundary",
     "Outside the system boundary",
     "On the boundary line",
     "Anywhere on the page"
    ],
    "a": 1,
    "why": "Actors are people or other systems that use our system, so they stand outside it and are connected by lines.",
    "ow": [
     "The boundary holds only what the system does: the use cases. Actors use the system, so they are outside it.",
     "Actors are people or other systems that use our system, so they stand outside it and are connected by lines.",
     "There is no such rule in UML. An actor is either part of the system (then it is not an actor) or outside it.",
     "The position has a meaning: inside the boundary means part of the system. Actors always go outside."
    ],
    "ctx": "<b>Use case diagram</b> &middot; You are drawing the system boundary of CLBS.",
    "part": "Part A: Notation"
   },
   {
    "id": "l7q2",
    "q": "Which is the best name for a use case?",
    "o": [
     "\"Booking screen\"",
     "\"Click the Book button\"",
     "\"Book Seat\"",
     "\"Ahmed books\""
    ],
    "a": 2,
    "why": "Verb + noun, and it is a complete goal of the student.",
    "ow": [
     "A screen is part of the design. A use case is a goal of the actor, not a page.",
     "A single click is one step of a scenario, not a whole goal.",
     "Verb + noun, and it is a complete goal of the student.",
     "Use cases are not about one person, and the name must start with a verb."
    ],
    "ctx": "<b>CLBS</b> &middot; Four names for the same use case.",
    "part": "Part A: Notation"
   },
   {
    "id": "l7q3",
    "q": "Which one is a correct actor?",
    "o": [
     "\"Ahmed Ali\"",
     "\"Student\"",
     "\"The CLBS database\"",
     "\"Login page\""
    ],
    "a": 1,
    "why": "It is a role that many people play, and it uses the system directly.",
    "ow": [
     "An actor is a role, not a person. Ahmed is one student; the actor is Student.",
     "It is a role that many people play, and it uses the system directly.",
     "The database is part of the system itself. Actors are outside the system.",
     "A page is part of the design, not someone who uses the system."
    ],
    "ctx": "<b>CLBS</b> &middot; Four candidates for actors of CLBS.",
    "part": "Part A: Notation"
   },
   {
    "id": "l7q4",
    "q": "Is the diner an actor of the system?",
    "o": [
     "Yes",
     "No"
    ],
    "a": 1,
    "why": "Only people who use the system directly are actors. The diner never touches it.",
    "ow": [
     "The diner is in the story, but he never uses the system: he talks to the waiter, who enters the order.",
     "Only people who use the system directly are actors. The diner never touches it."
    ],
    "ctx": "<b>Orjwa restaurant</b> &middot; \"... the waiters enter the orders (a list of dishes and drinks ordered by the diner) into the system.\"",
    "part": "Part A: Notation"
   },
   {
    "id": "l7q5",
    "q": "What does this line mean?",
    "o": [
     "The student takes part in (uses) the Book Seat use case.",
     "Book Seat runs after the student logs in.",
     "The student is a kind of Book Seat.",
     "Data flows from the student to the database."
    ],
    "a": 0,
    "why": "This is an association: the actor communicates with the system through this use case.",
    "ow": [
     "This is an association: the actor communicates with the system through this use case.",
     "Use case diagrams do not show order. The order of steps belongs in the scenario.",
     "\"A kind of\" is generalization, drawn with a hollow triangle, and only between two actors or two use cases.",
     "Use case diagrams do not show data flow; that is another kind of diagram."
    ],
    "ctx": "<b>Use case diagram</b> &middot; A solid line joins the actor Student to the use case Book Seat.",
    "part": "Part A: Notation"
   },
   {
    "id": "l7q6",
    "q": "How are Borrow Book and Check Availability related?",
    "o": [
     "Include",
     "Extend",
     "Generalization"
    ],
    "a": 0,
    "why": "Availability is checked every single time a book is borrowed, so Borrow Book always uses Check Availability.",
    "ow": [
     "Availability is checked every single time a book is borrowed, so Borrow Book always uses Check Availability.",
     "Extend is for something that happens only sometimes. The check happens every time.",
     "Check Availability is not a kind of Borrow Book; it is a part of it."
    ],
    "ctx": "<b>Library system</b> &middot; \"If the member decides to borrow a book, he selects the book and checks its availability.\"",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q7",
    "q": "How are Reserve Book and Borrow Book related?",
    "o": [
     "Include",
     "Extend",
     "Generalization"
    ],
    "a": 1,
    "why": "Reserve Book adds extra behavior to Borrow Book only under a condition: [book not available].",
    "ow": [
     "Reserving does not happen every time: only when the book is not available.",
     "Reserve Book adds extra behavior to Borrow Book only under a condition: [book not available].",
     "Reserving is not a kind of borrowing; it is an optional extra."
    ],
    "ctx": "<b>Library system</b> &middot; \"The member can also reserve a book if it is currently not available.\"",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q8",
    "q": "How are Apply Insurance and Make Payment related?",
    "o": [
     "Include",
     "Extend",
     "Generalization"
    ],
    "a": 1,
    "why": "Insurance is optional: it extends Make Payment only when the patient has insurance.",
    "ow": [
     "\"May\" and \"if it is available\" mean it does not happen every time. Include would mean every payment uses insurance.",
     "Insurance is optional: it extends Make Payment only when the patient has insurance.",
     "Applying insurance is not a kind of payment; it is an optional step of it."
    ],
    "ctx": "<b>Hospital system</b> &middot; \"The patient may apply insurance coverage during the payment process if it is available.\"",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q9",
    "q": "How are they related to Place Order?",
    "o": [
     "Include",
     "Extend",
     "Generalization"
    ],
    "a": 2,
    "why": "\"Variations of a more general\" use case means \"a kind of\": a hollow triangle pointing to Place Order.",
    "ow": [
     "Place Order does not use Phone Order as a step. They are kinds of placing an order.",
     "They are not optional extras added to Place Order; each one is a full kind of order.",
     "\"Variations of a more general\" use case means \"a kind of\": a hollow triangle pointing to Place Order."
    ],
    "ctx": "<b>Order management system</b> &middot; \"Phone Order and Internet Order are both variations of the more general Place Order use case.\"",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q10",
    "q": "Where does the dashed arrow point?",
    "o": [
     "From Borrow Book to Reserve Book",
     "From Reserve Book to Borrow Book",
     "No arrow head, just a dashed line",
     "Arrow heads on both ends"
    ],
    "a": 1,
    "why": "For extend, the arrow starts at the extending use case and points to the base use case.",
    "ow": [
     "This is the most common mistake. The extending use case points back to the base use case it extends.",
     "For extend, the arrow starts at the extending use case and points to the base use case.",
     "Both include and extend are dashed arrows with a head and a label.",
     "A dependency has one direction only."
    ],
    "ctx": "<b>Library system</b> &middot; Reserve Book «extend» Borrow Book.",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q11",
    "q": "Where does the dashed arrow point?",
    "o": [
     "From Borrow Book to Check Availability",
     "From Check Availability to Borrow Book",
     "It is a solid line, not dashed",
     "It has a hollow triangle"
    ],
    "a": 0,
    "why": "For include, the arrow goes from the base use case to the part it always uses.",
    "ow": [
     "For include, the arrow goes from the base use case to the part it always uses.",
     "That is the direction of extend. Include points to the reused part.",
     "Include and extend are always dashed. Solid lines are associations and generalizations.",
     "The hollow triangle is only for generalization."
    ],
    "ctx": "<b>Library system</b> &middot; Borrow Book «include» Check Availability.",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q12",
    "q": "How do you draw this?",
    "o": [
     "Actor generalization: New patient → Patient, hollow triangle",
     "An association line between the two actors",
     "New patient «include» Patient",
     "Draw New patient inside the boundary"
    ],
    "a": 0,
    "why": "A new patient is a kind of patient, so he inherits all the patient's use cases and adds Open File.",
    "ow": [
     "A new patient is a kind of patient, so he inherits all the patient's use cases and adds Open File.",
     "Actors are never joined by associations; associations join actors to use cases.",
     "Include is only between use cases, never between actors.",
     "Actors are always outside the boundary."
    ],
    "ctx": "<b>Appointment system</b> &middot; \"A new patient can do everything a patient does, and can also open a file.\"",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q13",
    "q": "Which use case is abstract?",
    "o": [
     "Phone Order",
     "Internet Order",
     "Place Order",
     "None of them"
    ],
    "a": 2,
    "why": "It only runs through its children; no actor starts it by itself, so it is abstract (written in italics).",
    "ow": [
     "The Customer starts it directly, so it is a concrete use case.",
     "The Internet Customer starts it directly.",
     "It only runs through its children; no actor starts it by itself, so it is abstract (written in italics).",
     "Place Order is never started directly, which is exactly what abstract means."
    ],
    "ctx": "<b>Order management system</b> &middot; Customer starts Phone Order; Internet Customer starts Internet Order. No actor starts Place Order directly.",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q14",
    "q": "Who starts this use case?",
    "o": [
     "Nobody: a use case with no actor is an error",
     "A \"Time\" actor",
     "The student",
     "The database"
    ],
    "a": 1,
    "why": "The system clock starts it. For clarity we draw a fictive actor called Time.",
    "ow": [
     "Normally every use case has an actor, but a scheduled use case is a known exception. It is started by the clock.",
     "The system clock starts it. For clarity we draw a fictive actor called Time.",
     "The student does nothing: the reminder is sent automatically.",
     "The database is part of the system, not an actor."
    ],
    "ctx": "<b>CLBS</b> &middot; Every night at 8 pm, CLBS emails each student a reminder of tomorrow's bookings.",
    "part": "Part B: Relationships"
   },
   {
    "id": "l7q15",
    "q": "Which one is written for EVERY use case?",
    "o": [
     "High-level description",
     "Expanded description"
    ],
    "a": 0,
    "why": "Every use case gets a short description: actors, goal and 2 or 3 sentences.",
    "ow": [
     "Every use case gets a short description: actors, goal and 2 or 3 sentences.",
     "Expanded descriptions take time, so they are written for the most important use cases only."
    ],
    "ctx": "<b>Use case descriptions</b> &middot; High-level description or expanded description.",
    "part": "Part C: Descriptions"
   },
   {
    "id": "l7q16",
    "q": "Which part of the expanded description is this?",
    "o": [
     "Precondition",
     "Trigger",
     "Postcondition",
     "Alternative course"
    ],
    "a": 0,
    "why": "It must be true before the use case can start.",
    "ow": [
     "It must be true before the use case can start.",
     "Close, but the trigger is the event that starts the use case (\"the student opens the list of sessions\"). Being logged in is a state, not an event.",
     "The postcondition is what is true at the end, after the booking.",
     "Alternative courses describe what happens when a step fails."
    ],
    "ctx": "<b>Book Seat</b> &middot; \"The student is logged in.\"",
    "part": "Part C: Descriptions"
   },
   {
    "id": "l7q17",
    "q": "Which part of the expanded description is this?",
    "o": [
     "Precondition",
     "Main scenario",
     "Postcondition",
     "Trigger"
    ],
    "a": 2,
    "why": "It is what is true when the use case ends successfully.",
    "ow": [
     "This describes the result, not what must be true before starting.",
     "The main scenario is the list of numbered steps, not the final result.",
     "It is what is true when the use case ends successfully.",
     "The trigger starts the use case; this sentence describes its end."
    ],
    "ctx": "<b>Book Seat</b> &middot; \"One seat is booked for the student, and the free seats of the session decrease by one.\"",
    "part": "Part C: Descriptions"
   },
   {
    "id": "l7q18",
    "q": "Where does this sentence go?",
    "o": [
     "In the main scenario",
     "In the alternative courses",
     "In the precondition",
     "In the use case diagram"
    ],
    "a": 1,
    "why": "It describes what happens when step 5 does not succeed, and it refers to the step number.",
    "ow": [
     "The main scenario is the normal, successful path. A step that fails goes elsewhere.",
     "It describes what happens when step 5 does not succeed, and it refers to the step number.",
     "The precondition is checked before the use case starts, not during a step.",
     "The diagram shows names and relationships only, not what happens in a step."
    ],
    "ctx": "<b>Book Seat</b> &middot; \"Step 5. No seat is free: the system marks the session Full and offers the waiting list.\"",
    "part": "Part C: Descriptions"
   },
   {
    "id": "l7q19",
    "q": "Which line belongs in the System response column?",
    "o": [
     "\"The waiter inputs the table number.\"",
     "\"The system confirms the dishes availability.\"",
     "\"The waiter confirms the order.\"",
     "\"The diner orders a meal.\""
    ],
    "a": 1,
    "why": "It is what the system does in response to the waiter's input.",
    "ow": [
     "This is something the waiter does: Actor action column.",
     "It is what the system does in response to the waiter's input.",
     "This is an actor action.",
     "The diner is not an actor, and talking to the waiter happens outside the system."
    ],
    "ctx": "<b>Take Order</b> &middot; Four lines from the Take Order scenario.",
    "part": "Part C: Descriptions"
   },
   {
    "id": "l7q20",
    "q": "Which step does NOT belong in a scenario?",
    "o": [
     "\"The student chooses a session and presses Book.\"",
     "\"The system checks that a seat is free.\"",
     "\"The system runs SELECT * FROM sessions WHERE seats &gt; 0.\"",
     "\"The system emails the confirmation.\""
    ],
    "a": 2,
    "why": "This is a design detail (how the system is built). A scenario says what happens, not how it is coded.",
    "ow": [
     "This is a correct actor action.",
     "This is a correct system response.",
     "This is a design detail (how the system is built). A scenario says what happens, not how it is coded.",
     "This is a correct system response."
    ],
    "ctx": "<b>Book Seat</b> &middot; Four steps written by a student for the Book Seat scenario.",
    "part": "Part C: Descriptions"
   }
  ],
  "tf": [],
  "essay": []
 },
 {
  "id": "lab-8",
  "tab": "Lab 8",
  "title": "Lab 8 &middot; Data flow diagrams",
  "meta": "18 questions &middot; multiple choice",
  "mcq": [
   {
    "id": "l8q1",
    "q": "In the library DFD, what are the Student Records?",
    "o": [
     "An external entity",
     "A data store",
     "A process",
     "A data flow"
    ],
    "a": 0,
    "why": "They belong to another university system, outside the library system, and only give data to it.",
    "ow": [
     "They belong to another university system, outside the library system, and only give data to it.",
     "They are files, so this looks right, but they are not kept by the library system. Data kept by another system is an external entity.",
     "A process changes data. The student files only provide data.",
     "A data flow is data moving on an arrow; the files are a source of data."
    ],
    "ctx": "<b>Library case</b> &middot; \"... checked against the student files (for student borrowers) ...\" The student files are kept by the university student affairs system.",
    "part": "Part A: Symbols and names"
   },
   {
    "id": "l8q2",
    "q": "In the library DFD, what is the guest file?",
    "o": [
     "An external entity",
     "A data store",
     "A process",
     "It should not appear in any DFD"
    ],
    "a": 1,
    "why": "It is data at rest kept by the library system: D5 Guests.",
    "ow": [
     "The guest file belongs to the library itself, so it is inside the system.",
     "It is data at rest kept by the library system: D5 Guests.",
     "A file does not change data; it keeps it.",
     "It is read when a guest borrows a book, so it appears in the level-0 DFD."
    ],
    "ctx": "<b>Library case</b> &middot; \"... or the library's own guest file (for individuals issued a guest card by the library).\"",
    "part": "Part A: Symbols and names"
   },
   {
    "id": "l8q3",
    "q": "Which is a correct process name?",
    "o": [
     "\"Bookings\"",
     "\"Book Seat\"",
     "\"Student\"",
     "\"Booking request\""
    ],
    "a": 1,
    "why": "A verb phrase that says what the process does to the data.",
    "ow": [
     "A noun is a name for a data store or a flow. A process does something: use a verb phrase.",
     "A verb phrase that says what the process does to the data.",
     "This is an external entity.",
     "This is a data flow: data that moves, a noun phrase."
    ],
    "ctx": "<b>Naming</b> &middot; Four names for a process of CLBS.",
    "part": "Part A: Symbols and names"
   },
   {
    "id": "l8q4",
    "q": "Which is a correct data flow label?",
    "o": [
     "\"Send due date\"",
     "\"Due date\"",
     "\"Then tell the borrower\"",
     "\"If no fines\""
    ],
    "a": 1,
    "why": "A noun phrase that names the data on the arrow.",
    "ow": [
     "A flow carries data, so its label is a noun phrase. \"Send\" is an action.",
     "A noun phrase that names the data on the arrow.",
     "This is a step or control, not data.",
     "A condition belongs in a flowchart or in the process logic, not on a DFD arrow."
    ],
    "ctx": "<b>Naming</b> &middot; Four labels for the arrow from the system to the borrower.",
    "part": "Part A: Symbols and names"
   },
   {
    "id": "l8q5",
    "q": "What is wrong?",
    "o": [
     "A flow goes from an entity to another entity",
     "The process has no output",
     "Process names must be nouns",
     "There is no error"
    ],
    "a": 0,
    "why": "\"Seat request\" goes from Student to TA without passing through a process. Data between two entities is outside the system and is not drawn.",
    "ow": [
     "\"Seat request\" goes from Student to TA without passing through a process. Data between two entities is outside the system and is not drawn.",
     "True, 2.0 also has no output here, but the clearest error is the flow between two entities.",
     "Process names are verb phrases: \"Book Seat\" is correct.",
     "Look at the arrow on top: it joins two external entities."
    ],
    "ctx": "<b>DFD</b> &middot; Look at the arrows of this diagram.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab8-q_e2e.png"
   },
   {
    "id": "l8q6",
    "q": "What is wrong?",
    "o": [
     "A flow goes directly from a store to another store",
     "The arrow should point the other way",
     "Data stores must be named with verbs",
     "There is no error"
    ],
    "a": 0,
    "why": "Data moves only through a process. A process must read D2 and write D3.",
    "ow": [
     "Data moves only through a process. A process must read D2 and write D3.",
     "The direction is not the problem; no flow may join two stores at all.",
     "Data stores are nouns: Sessions, Bookings.",
     "A flow between two stores is never allowed."
    ],
    "ctx": "<b>DFD</b> &middot; Look at the arrow between the two stores.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab8-q_s2s.png"
   },
   {
    "id": "l8q7",
    "q": "What is wrong?",
    "o": [
     "3.0 is a black hole: inputs only",
     "3.0 is a miracle: outputs only",
     "A store cannot give data to a process",
     "There is no error"
    ],
    "a": 0,
    "why": "A process must give at least one output. Here 3.0 should, for example, write the attendance to D3.",
    "ow": [
     "A process must give at least one output. Here 3.0 should, for example, write the attendance to D3.",
     "A miracle has outputs only. 3.0 has inputs only.",
     "A flow out of a store means the process reads it: this is allowed.",
     "Count the outputs of 3.0: there are none."
    ],
    "ctx": "<b>DFD</b> &middot; Process 3.0 receives two flows.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab8-q_hole.png"
   },
   {
    "id": "l8q8",
    "q": "What is wrong?",
    "o": [
     "An external entity writes directly to a data store",
     "The entity name must be a verb",
     "The flow label must be a verb",
     "There is no error"
    ],
    "a": 0,
    "why": "Data from an entity must pass through a process (4.0 Manage Labs) before it is stored.",
    "ow": [
     "Data from an entity must pass through a process (4.0 Manage Labs) before it is stored.",
     "Entities are nouns: Lab admin is correct.",
     "Flow labels are noun phrases: Lab details is correct.",
     "An entity can never write to a store directly."
    ],
    "ctx": "<b>DFD</b> &middot; The lab admin and the data store D1.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab8-q_e2s.png"
   },
   {
    "id": "l8q9",
    "q": "What is wrong?",
    "o": [
     "The process is named with a noun and a flow with a verb",
     "The store must be drawn closed on the right",
     "A process cannot write to a store",
     "There is no error"
    ],
    "a": 0,
    "why": "The process should be a verb phrase (\"Book Seat\") and the flow a noun phrase (\"Booking request\").",
    "ow": [
     "The process should be a verb phrase (\"Book Seat\") and the flow a noun phrase (\"Booking request\").",
     "In Gane and Sarson a data store is open on the right.",
     "A flow into a store means update: this is allowed.",
     "Check the labels: \"Bookings\" and \"Send booking\"."
    ],
    "ctx": "<b>DFD</b> &middot; Read the names of the process and of the flows.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab8-q_names.png"
   },
   {
    "id": "l8q10",
    "q": "What is wrong?",
    "o": [
     "Two flows between the same entity and process",
     "The process writes to a store",
     "The entity must not receive data",
     "There is no error"
    ],
    "a": 3,
    "why": "Every flow passes through the process, the process has inputs and outputs, and the names follow the rules.",
    "ow": [
     "Two different data flows can join the same two symbols, one in each direction.",
     "A flow into a store means update: this is correct.",
     "External entities can be sources and sinks of data.",
     "Every flow passes through the process, the process has inputs and outputs, and the names follow the rules."
    ],
    "ctx": "<b>DFD</b> &middot; A part of the CLBS level-0 DFD.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab8-q_ok.png"
   },
   {
    "id": "l8q11",
    "q": "Is this correct?",
    "o": [
     "No: a context diagram has no data stores",
     "Yes: every important store must appear",
     "Yes, if the store is numbered"
    ],
    "a": 0,
    "why": "The context diagram shows only process 0, the entities and the main flows. Stores appear from level 0.",
    "ow": [
     "The context diagram shows only process 0, the entities and the main flows. Stores appear from level 0.",
     "Stores are inside the system, and the context diagram shows the system as one closed process.",
     "Numbering does not change the rule."
    ],
    "ctx": "<b>Context diagram</b> &middot; A student draws a context diagram with the process, four entities and the data store D3 Bookings.",
    "part": "Part C: Levels and balancing"
   },
   {
    "id": "l8q12",
    "q": "How are its sub-processes numbered?",
    "o": [
     "1.1, 1.2, 1.3",
     "3.1, 3.2, 3.3",
     "4.0, 5.0, 6.0",
     "0.1, 0.2, 0.3"
    ],
    "a": 1,
    "why": "Sub-processes of 3.0 are 3.1, 3.2 ... and their own children would be 3.2.1, 3.2.2 ...",
    "ow": [
     "The first number must be the number of the parent process: 3.",
     "Sub-processes of 3.0 are 3.1, 3.2 ... and their own children would be 3.2.1, 3.2.2 ...",
     "These are level-0 numbers for new major processes.",
     "Process 0 is broken into the level-0 processes 1.0, 2.0 ..."
    ],
    "ctx": "<b>Numbering</b> &middot; You draw the level-1 DFD of process 3.0 Record Attendance.",
    "part": "Part C: Levels and balancing"
   },
   {
    "id": "l8q13",
    "q": "Are the two levels balanced?",
    "o": [
     "Yes, more detail is always allowed",
     "No: the new input must also appear in the context diagram",
     "Yes, if \"Complaint\" goes to a data store"
    ],
    "a": 1,
    "why": "Every flow into or out of the parent must match the child. Add \"Complaint\" to the context diagram, or remove it.",
    "ow": [
     "More detail inside the system is allowed, but a new flow from an external entity changes the scope.",
     "Every flow into or out of the parent must match the child. Add \"Complaint\" to the context diagram, or remove it.",
     "Where it goes does not matter; it is a new input from outside."
    ],
    "ctx": "<b>Balancing</b> &middot; In the context diagram the Student sends 2 flows to the system. In the level-0 DFD the Student sends 3 flows, with a new one called \"Complaint\".",
    "part": "Part C: Levels and balancing"
   },
   {
    "id": "l8q14",
    "q": "Is this balanced?",
    "o": [
     "Yes: the flow is split into its parts",
     "No: \"Cancelled booking\" is a new flow",
     "No: only one sub-process may write to a store"
    ],
    "a": 0,
    "why": "A composite flow may be split at the lower level, because it is the same data in parts.",
    "ow": [
     "A composite flow may be split at the lower level, because it is the same data in parts.",
     "It looks new, but it is part of the parent flow \"Booking\". This is data flow splitting, which keeps the levels balanced.",
     "Many sub-processes can write to the same store."
    ],
    "ctx": "<b>Balancing</b> &middot; Process 2.0 writes \"Booking\" to D3. In its level-1 DFD, 2.3 writes \"Booking\" and 2.4 writes \"Cancelled booking\" to D3.",
    "part": "Part C: Levels and balancing"
   },
   {
    "id": "l8q15",
    "q": "When should you stop?",
    "o": [
     "When each process does one thing: one calculation, one decision or one database operation",
     "Always at level 1",
     "When the diagram has 20 processes"
    ],
    "a": 0,
    "why": "Such a process is primitive: breaking it more adds no useful detail.",
    "ow": [
     "Such a process is primitive: breaking it more adds no useful detail.",
     "Some processes need level 2 or more; others need no level 1 at all.",
     "A diagram should have about 3 to 7 processes. Too many processes on one page means you skipped a level."
    ],
    "ctx": "<b>Decomposition</b> &middot; You keep breaking processes into smaller ones.",
    "part": "Part C: Levels and balancing"
   },
   {
    "id": "l8q16",
    "q": "Which type of DFD uses these names?",
    "o": [
     "Physical",
     "Logical"
    ],
    "a": 0,
    "why": "They say who does the work and on which medium.",
    "ow": [
     "They say who does the work and on which medium.",
     "A logical DFD removes the people and the media: \"Register Booking\", \"Bookings\"."
    ],
    "ctx": "<b>CLBS before the system</b> &middot; \"TA writes name in a notebook\" and a store called \"Paper list\".",
    "part": "Part D: Physical and logical"
   },
   {
    "id": "l8q17",
    "q": "Which type of DFD uses these names?",
    "o": [
     "Physical",
     "Logical"
    ],
    "a": 1,
    "why": "They describe what is done to the data, whatever the technology.",
    "ow": [
     "No person, paper or technology is named here.",
     "They describe what is done to the data, whatever the technology."
    ],
    "ctx": "<b>CLBS</b> &middot; \"Register Booking\" and a store called \"Bookings\".",
    "part": "Part D: Physical and logical"
   },
   {
    "id": "l8q18",
    "q": "Which DFDs do you draw in Phase 6?",
    "o": [
     "Current physical",
     "New logical",
     "New physical",
     "Current logical"
    ],
    "a": 1,
    "why": "What the new system does with the data, independent of the technology you will choose.",
    "ow": [
     "There is no current system to describe in your documentation project.",
     "What the new system does with the data, independent of the technology you will choose.",
     "It comes later, when the programs, database and devices are decided.",
     "It describes the old way of working, not your new system."
    ],
    "ctx": "<b>Your project</b> &middot; Your team designs a new system that does not exist yet.",
    "part": "Part D: Physical and logical"
   }
  ],
  "tf": [],
  "essay": []
 },
 {
  "id": "lab-10",
  "tab": "Lab 10",
  "title": "Lab 10 &middot; Sequence diagrams",
  "meta": "20 questions &middot; multiple choice",
  "mcq": [
   {
    "id": "l10q1",
    "q": "What does a dashed line with an open arrow show?",
    "o": [
     "A message (call)",
     "A reply (return)",
     "A lifeline",
     "A self message"
    ],
    "a": 1,
    "why": "It carries the answer back to the participant that sent the call, for example \"saved\".",
    "ow": [
     "A call is a solid line with a filled arrow.",
     "It carries the answer back to the participant that sent the call, for example \"saved\".",
     "A lifeline is a dashed vertical line with no arrow.",
     "A self message is an arrow that loops back to the same lifeline."
    ],
    "ctx": "<b>Notation</b> &middot; A sequence diagram has solid arrows and dashed arrows between the lifelines.",
    "part": "Part A: Notation"
   },
   {
    "id": "l10q2",
    "q": "What does this box show?",
    "o": [
     "The order of the messages",
     "The participant exists",
     "The participant is busy (an activation bar)",
     "A loop"
    ],
    "a": 2,
    "why": "It covers the time the participant is doing work or waiting for an answer.",
    "ow": [
     "The order comes from the vertical position and the numbers of the messages.",
     "That is what the whole dashed lifeline shows. The box shows when it is busy.",
     "It covers the time the participant is doing work or waiting for an answer.",
     "A loop is a frame with the operator \"loop\" and a guard."
    ],
    "ctx": "<b>Notation</b> &middot; On the lifeline of :Booking System there is a thin white box from message 1 to the last reply.",
    "part": "Part A: Notation"
   },
   {
    "id": "l10q3",
    "q": "How do you draw the registrar?",
    "o": [
     "As an actor (stick figure)",
     "As a data store",
     "He is not drawn",
     "As an object box :Registrar"
    ],
    "a": 0,
    "why": "The registrar is a person outside the online system, so he is an actor.",
    "ow": [
     "The registrar is a person outside the online system, so he is an actor.",
     "Data stores belong to DFDs, not to sequence diagrams.",
     "He sends the form and enters the details, so he is a participant.",
     "Boxes are for parts of a system or other systems. The registrar is a person."
    ],
    "ctx": "<b>Case 2: voter</b> &middot; \"... she contacts the electoral registrar, who sends her an application form.\"",
    "part": "Part A: Notation"
   },
   {
    "id": "l10q4",
    "q": "Which message label is best?",
    "o": [
     "Notify Exam",
     "send()",
     "exam date",
     "notifyExam(date, material)"
    ],
    "a": 3,
    "why": "A verb (the operation) with its arguments, as the case asks.",
    "ow": [
     "The operation is right, but the case asks for the arguments too.",
     "Too general, and the arguments are missing.",
     "A noun is the data of a reply, not a request.",
     "A verb (the operation) with its arguments, as the case asks."
    ],
    "ctx": "<b>Case 1: exam</b> &middot; \"An instructor first notifies the students of the exam date and the material to be covered.\"",
    "part": "Part A: Notation"
   },
   {
    "id": "l10q5",
    "q": "How do you draw \"records all marks\"?",
    "o": [
     "A reply to the students",
     "A message from the TA to the instructor",
     "A self message on the instructor",
     "A loop fragment"
    ],
    "a": 2,
    "why": "She does it alone, so the arrow loops back to her own lifeline: recordMarks(marks).",
    "ow": [
     "The students receive the papers later (returnPapers), not the recording.",
     "That is the marks coming back from the TA. Recording them is the instructor's own work.",
     "She does it alone, so the arrow loops back to her own lifeline: recordMarks(marks).",
     "Nothing is repeated here with a condition."
    ],
    "ctx": "<b>Case 1: exam</b> &middot; \"She then records all marks and returns the papers to the students.\"",
    "part": "Part A: Notation"
   },
   {
    "id": "l10q6",
    "q": "In which direction does time run?",
    "o": [
     "It is not shown",
     "From top to bottom",
     "From left to right",
     "From bottom to top"
    ],
    "a": 1,
    "why": "Message 1 is at the top; later messages are lower.",
    "ow": [
     "Showing the order in time is the whole point of a sequence diagram.",
     "Message 1 is at the top; later messages are lower.",
     "Left to right is where the participants stand.",
     "It is the opposite."
    ],
    "ctx": "<b>Notation</b> &middot; Look at any sequence diagram in the handout.",
    "part": "Part A: Notation"
   },
   {
    "id": "l10q7",
    "q": "What is wrong in this diagram?",
    "o": [
     "The actor must be on the right",
     "The reply needs a number",
     "Nothing is wrong",
     "The call and the reply use each other's line styles"
    ],
    "a": 3,
    "why": "bookSeat is a call (solid, filled arrow) and confirmation is a reply (dashed, open arrow).",
    "ow": [
     "The actor who starts the scenario usually stands on the left.",
     "Replies are usually not numbered; the calls are.",
     "Look at the line styles.",
     "bookSeat is a call (solid, filled arrow) and confirmation is a reply (dashed, open arrow)."
    ],
    "ctx": "<b>CLBS</b> &middot; A student books a seat.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab10-q_reply_solid.png"
   },
   {
    "id": "l10q8",
    "q": "What is wrong in this diagram?",
    "o": [
     "The alt parts have no guards",
     "Nothing is wrong",
     "The replies must be solid lines",
     "It should be opt, not alt"
    ],
    "a": 0,
    "why": "Each part needs a condition: [seat is free] and [else].",
    "ow": [
     "Each part needs a condition: [seat is free] and [else].",
     "When does each reply happen? The diagram does not say.",
     "Replies are dashed.",
     "There are two different results, so alt is right. The problem is the missing guards."
    ],
    "ctx": "<b>CLBS</b> &middot; A student books a seat; the system confirms or says the session is full.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab10-q_no_guard.png"
   },
   {
    "id": "l10q9",
    "q": "What is wrong in this diagram?",
    "o": [
     "checkBalance must be a self message",
     "The page should call the database directly",
     "The database replies to the transfer page, but the call came from the authentication service",
     "Nothing is wrong"
    ],
    "a": 2,
    "why": "A reply goes back to the participant that sent the call. Then the authentication service replies to the page.",
    "ow": [
     "The balance is in the database, so it is a call to the database.",
     "The case says the authentication service talks to the database.",
     "A reply goes back to the participant that sent the call. Then the authentication service replies to the page.",
     "Follow the reply arrow: where did the call come from?"
    ],
    "ctx": "<b>Case 3: banking</b> &middot; The transfer page asks the authentication service to authorize a transfer.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab10-q_wrong_reply.png"
   },
   {
    "id": "l10q10",
    "q": "What is wrong in this diagram?",
    "o": [
     "notify must be a dashed arrow",
     "Nothing: it is correct",
     "The email service must be an actor",
     "The loop should be alt"
    ],
    "a": 1,
    "why": "Call, loop with a guard, and a reply to the TA. All good.",
    "ow": [
     "notify is a request to the email service, so it is a solid call.",
     "Call, loop with a guard, and a reply to the TA. All good.",
     "An external system may be drawn as a box or as an actor. Both are accepted.",
     "\"Every booked student\" is a repeat, so loop is right."
    ],
    "ctx": "<b>CLBS</b> &middot; A TA cancels a session; every booked student is notified.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab10-q_ok.png"
   },
   {
    "id": "l10q11",
    "q": "What is wrong in this diagram?",
    "o": [
     "confirmation must be solid",
     "The messages are in the wrong order",
     "Nothing is wrong",
     "The replies are missing"
    ],
    "a": 1,
    "why": "selectTransfer comes first and returns the form; enterDetails comes after it.",
    "ow": [
     "It is a reply, so dashed is right.",
     "selectTransfer comes first and returns the form; enterDetails comes after it.",
     "Read the case and compare the order from top to bottom.",
     "There are two replies."
    ],
    "ctx": "<b>Case 3: banking</b> &middot; The customer selects transfer, then enters the account and amount.",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab10-q_order.png"
   },
   {
    "id": "l10q12",
    "q": "What is the main problem?",
    "o": [
     "The TA must be a box",
     "The instructor should have no activation bar",
     "The messages have no arguments, and steps of the case are missing",
     "\"Return marks\" should be a dashed reply"
    ],
    "a": 2,
    "why": "notifyExam(date, material), markPapers(answerSheets, sampleSolutions) ... and the copying, handing out and handing in steps are missing.",
    "ow": [
     "The TA is a person, so a stick figure is right.",
     "She is busy during the whole process, so the bar is right.",
     "notifyExam(date, material), markPapers(answerSheets, sampleSolutions) ... and the copying, handing out and handing in steps are missing.",
     "True, the marks come back as a reply, but the bigger problem is the missing arguments and steps."
    ],
    "ctx": "<b>Case 1: exam</b> &middot; The case asks: \"show the operation of each interaction, and what its arguments are.\"",
    "part": "Part B: Find the error",
    "img": "assets/quiz/lab10-q_noargs.png"
   },
   {
    "id": "l10q13",
    "q": "Which fragment do you use?",
    "o": [
     "alt",
     "loop",
     "opt",
     "No fragment"
    ],
    "a": 0,
    "why": "Two different results, each with its own guard: [no fines and no overdue] and [else].",
    "ow": [
     "Two different results, each with its own guard: [no fines and no overdue] and [else].",
     "Nothing repeats.",
     "opt fits when nothing happens otherwise. Here the borrower is told why, so there is a second part.",
     "There is a condition, so a fragment is needed."
    ],
    "ctx": "<b>Library case</b> &middot; \"If no fines or overdue books are found, the book is checked out.\" Otherwise the borrower is told why he cannot borrow.",
    "part": "Part C: Fragments"
   },
   {
    "id": "l10q14",
    "q": "Which fragment do you use?",
    "o": [
     "alt",
     "opt [student is booked]",
     "No fragment",
     "loop [for each booked student]"
    ],
    "a": 3,
    "why": "\"Every\" means the message is repeated once for each student.",
    "ow": [
     "There is no choice between results.",
     "It has a condition, but it does not show that the email is sent many times.",
     "One arrow would mean one email.",
     "\"Every\" means the message is repeated once for each student."
    ],
    "ctx": "<b>CLBS UC7</b> &middot; \"The system emails every booked student.\"",
    "part": "Part C: Fragments"
   },
   {
    "id": "l10q15",
    "q": "How do you draw the steps after the check?",
    "o": [
     "loop [form is correct]",
     "alt [form is correct] / [else]",
     "opt [form is correct]",
     "No fragment"
    ],
    "a": 2,
    "why": "They happen only if the form is correct; the case says nothing about the other case.",
    "ow": [
     "Nothing repeats.",
     "Correct only if you also draw what happens otherwise, which the case does not give.",
     "They happen only if the form is correct; the case says nothing about the other case.",
     "\"Checks ... and then\" means the next steps depend on the check."
    ],
    "ctx": "<b>Case 2: voter</b> &middot; \"The registrar checks the form is filled out correctly, and then enters her details in the registration database.\"",
    "part": "Part C: Fragments"
   },
   {
    "id": "l10q16",
    "q": "Where is the guard written?",
    "o": [
     "Guards are not needed",
     "In square brackets, at the top of each part",
     "In the message label",
     "In a note outside the frame"
    ],
    "a": 1,
    "why": "For example [approved] and, after the dashed line, [not approved].",
    "ow": [
     "Without guards, the reader does not know when each part happens.",
     "For example [approved] and, after the dashed line, [not approved].",
     "The label is verb(arguments); the condition belongs to the fragment.",
     "The guard is inside the frame, at the start of its part."
    ],
    "ctx": "<b>Notation</b> &middot; A fragment has an operator in its top left corner.",
    "part": "Part C: Fragments"
   },
   {
    "id": "l10q17",
    "q": "How do you show the precondition in the sequence diagram?",
    "o": [
     "Put the whole diagram in opt [logged in]",
     "Draw login() as the first message",
     "As a self message",
     "It is not drawn: it is true before the diagram starts"
    ],
    "a": 3,
    "why": "The diagram starts with the trigger, \"The student opens the list of sessions\".",
    "ow": [
     "The precondition is always true here, so there is no choice.",
     "That would be another use case. Draw it only if your scenario starts with the login.",
     "Logging in is not work that the system does on its own.",
     "The diagram starts with the trigger, \"The student opens the list of sessions\"."
    ],
    "ctx": "<b>CLBS UC2</b> &middot; The Phase 5 scenario of Book Seat has the precondition \"The student is logged in.\"",
    "part": "Part D: From scenario to diagram"
   },
   {
    "id": "l10q18",
    "q": "Which participants should it have?",
    "o": [
     "The actors, the parts of the system that do the work, and the external systems",
     "Only the actors",
     "Only :System",
     "Every person in the faculty"
    ],
    "a": 0,
    "why": "For CLBS: Student, :CLBS App, :Booking Service, :Database, Email service.",
    "ow": [
     "For CLBS: Student, :CLBS App, :Booking Service, :Database, Email service.",
     "Then the messages inside the system are not shown.",
     "One box for the whole system is allowed for a simple case, but it hides who does the work.",
     "Only those who take part in this scenario."
    ],
    "ctx": "<b>Phase 8</b> &middot; Your team draws the sequence diagram of one Phase 5 use case.",
    "part": "Part D: From scenario to diagram"
   },
   {
    "id": "l10q19",
    "q": "Where does it go in the sequence diagram?",
    "o": [
     "It is not drawn",
     "In a note",
     "In a part of an alt (or opt) fragment, with its guard",
     "In a separate sequence diagram"
    ],
    "a": 2,
    "why": "In CLBS Book Seat it is the [no free seat] part of the alt.",
    "ow": [
     "The diagram must show every alternative course of the scenario.",
     "Notes are not part of the flow of messages.",
     "In CLBS Book Seat it is the [no free seat] part of the alt.",
     "Possible for a very long alternative, but a fragment keeps the whole scenario in one picture."
    ],
    "ctx": "<b>Phase 8</b> &middot; A Phase 5 scenario has an alternative course: \"Step 5. No seat is free: the system marks the session Full.\"",
    "part": "Part D: From scenario to diagram"
   },
   {
    "id": "l10q20",
    "q": "What does an X at the end of a lifeline mean?",
    "o": [
     "An error",
     "The object is destroyed",
     "The end of the diagram",
     "The participant finished its work"
    ],
    "a": 1,
    "why": "Use it only when the scenario destroys the object; otherwise leave the lifeline open.",
    "ow": [
     "Errors are shown with alt parts and replies, not with X.",
     "Use it only when the scenario destroys the object; otherwise leave the lifeline open.",
     "The diagram simply ends; no X is needed.",
     "The end of an activation bar already shows that."
    ],
    "ctx": "<b>Notation</b> &middot; Some diagrams end every lifeline with a big X.",
    "part": "Part D: From scenario to diagram"
   }
  ],
  "tf": [],
  "essay": []
 }
]);

function MX(s) {
  var rows = s.split(';').map(function (r) { return r.trim().split(/\s+/); });
  var n = rows[0].length, out = '';
  rows.forEach(function (r) { r.forEach(function (c) { out += '<span>' + c + '</span>'; }); });
  return '<span class="mat"><span class="br l"></span><span class="g" style="grid-template-columns:repeat(' + n + ',auto)">' + out + '</span><span class="br r"></span></span>';
}
function AU(s) {
  var L = [], R = [];
  s.split(';').forEach(function (r) { var p = r.split('|'); L.push(p[0].trim().split(/\s+/)); R.push(p[1].trim().split(/\s+/)); });
  var lc = L[0].length, rc = R[0].length, lh = '', rh = '';
  L.forEach(function (r) { r.forEach(function (c) { lh += '<span>' + c + '</span>'; }); });
  R.forEach(function (r) { r.forEach(function (c) { rh += '<span>' + c + '</span>'; }); });
  return '<span class="mat"><span class="br l"></span><span class="g" style="grid-template-columns:repeat(' + lc + ',auto)">' + lh +
    '</span><span class="br" style="width:0;flex:0 0 0;border:0;border-left:1.4px solid #55688a"></span><span class="g" style="grid-template-columns:repeat(' + rc + ',auto)">' + rh +
    '</span><span class="br r"></span></span>';
}
function FR(a, b) { return '<span class="frac"><span class="n">' + a + '</span><span class="d">' + b + '</span></span>'; }
function M(s) { return '<span class="m">' + s + '</span>'; }
