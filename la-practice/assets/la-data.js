/* Linear Algebra practice - question data.
   Every question in Dr. Manar's seven section sheets (the section exercises and the task sets).
   No answer key ships with the sheets: every answer and worked solution here was worked out from the course material. */
window.LA_DOCS = window.LA_DOCS || [];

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

window.LA_DOCS.push({
  id: "sheet-1", tab: "ورقة 1", title: "Sheet 1 · Linear Equations &amp; Matrices", meta: "Linear Algebra · Dr. Manar · Sheet 1",
  mcq: [
    {id:"s1-m1", q:"How many solutions does the system "+M("2x &minus; y = 4")+" , "+M("4x &minus; 2y = 8")+" have?", o:["Exactly one","Infinitely many","None","Exactly two"], a:1,
     why:"The second equation is twice the first, so the two equations say the same thing. One independent equation in two unknowns leaves a free variable, so there are <b>infinitely many</b> solutions: the lines are coincident."},
    {id:"s1-m2", q:"How many solutions does the system "+M("x + 2y = 5")+" , "+M("x + 2y = 1")+" have?", o:["Exactly one","Infinitely many","None","Exactly two"], a:2,
     why:"Same left side, different right side: subtracting gives <span class=\"m\">0 = 4</span>, a contradiction. The lines are parallel and distinct, so there is <b>no solution</b>."},
    {id:"s1-m3", q:"A is "+M("3 &times; 2")+", B is "+M("2 &times; 4")+", C is "+M("4 &times; 3")+". What is the order of AB, if it exists?", o:[M("3 &times; 4"),M("2 &times; 2"),M("4 &times; 3"),"AB is not defined"], a:0,
     why:"A has 2 columns and B has 2 rows, so AB exists; the outer numbers give the order: <b>3 &times; 4</b>."},
    {id:"s1-m4", q:"With the same matrices, is BA defined?", o:["Yes, and it is 4 &times; 3","Yes, and it is 2 &times; 2","No, the inner numbers do not match","Only if A is square"], a:2,
     why:"B has 4 columns and A has 3 rows. <b>4 &ne; 3</b>, so the inner numbers do not match and BA does not exist."},
    {id:"s1-m5", q:"Which of these equations in x, y, z is <b>not</b> linear?", o:[M("x + 2&pi;y &minus; z = 12"),M("x + y<sup>2</sup> + z = 1"),M("cos(&pi;/4)&thinsp;x &minus; y + z = 3"),"All three are linear"], a:1,
     why:"<span class=\"m\">y<sup>2</sup></span> is a variable to the second power, so the second one is non-linear. The other two have constants (<span class=\"m\">2&pi;</span>, <span class=\"m\">cos(&pi;/4)</span>) multiplying the variables, which is allowed."},
    {id:"s1-m6", q:"For which value of k does "+M("x + ky = 2")+" , "+M("2x + 4y = 4")+" have infinitely many solutions?", o:[M("k = 2"),M("k = 4"),M("k = 0"),M("k = 1")], a:0,
     why:"Divide the second equation by 2: <span class=\"m\">x + 2y = 2</span>. That is identical to the first equation exactly when <b>k = 2</b>, which makes the two lines coincide. Part (ii) of the same sheet question asks for a value of k giving <b>no solution</b>: there is none. For every real k the lines meet once (k &ne; 2) or coincide (k = 2), so the system is never inconsistent."}
  ],
  tf: [
    {id:"s1-t1", q:M("5x &minus; 3y + 2z = 0")+" is a linear equation.", a:true,
     why:"Every variable is to the first power with a constant coefficient, so it is linear."},
    {id:"s1-t2", q:M("x<sub>1</sub> + 4x<sub>2</sub> &minus; x<sub>1</sub>x<sub>3</sub> = 7")+" is a linear equation.", a:false,
     why:"It contains the product <span class=\"m\">x<sub>1</sub>x<sub>3</sub></span> of two variables, which is not allowed in a linear equation."},
    {id:"s1-t3", q:M("&radic;x + y = 4")+" is a linear equation.", a:false,
     why:"<span class=\"m\">&radic;x</span> puts a variable inside a non-linear function (a square root), so the equation is non-linear."}
  ],
  essay: [
    {id:"s1-e1", q:"A is "+M("3 &times; 2")+", B is "+M("2 &times; 4")+". Calculate AB for "+MX("2 1;0 -1;3 2")+" and "+MX("1 0;2 4")+".",
     steps:[
       "Here A is <span class=\"m\">3 &times; 2</span> and B is <span class=\"m\">2 &times; 2</span>. The inner numbers match (2 = 2), so AB exists and its order is <span class=\"m\">3 &times; 2</span>.",
       "Row 1: (2)(1) + (1)(2) = 4, and (2)(0) + (1)(4) = 4.",
       "Row 2: (0)(1) + (&minus;1)(2) = &minus;2, and (0)(0) + (&minus;1)(4) = &minus;4.",
       "Row 3: (3)(1) + (2)(2) = 7, and (3)(0) + (2)(4) = 8."],
     ans:"AB = "+MX("4 4;-2 -4;7 8")},
    {id:"s1-e2", q:"P = "+MX("1 3;2 4")+" and Q = "+MX("-1 0;2 1")+". Compute PQ and QP, show that they differ, and show that PI<sub>2</sub> = P.",
     steps:[
       "PQ: row 1 of P with both columns of Q gives <span class=\"m\">(1)(&minus;1)+(3)(2)=5</span> and <span class=\"m\">(1)(0)+(3)(1)=3</span>; row 2 gives <span class=\"m\">(2)(&minus;1)+(4)(2)=6</span> and <span class=\"m\">(2)(0)+(4)(1)=4</span>.",
       "QP: row 1 of Q gives <span class=\"m\">(&minus;1)(1)+(0)(2)=&minus;1</span> and <span class=\"m\">(&minus;1)(3)+(0)(4)=&minus;3</span>; row 2 gives <span class=\"m\">(2)(1)+(1)(2)=4</span> and <span class=\"m\">(2)(3)+(1)(4)=10</span>.",
       "The two products are different matrices, so <span class=\"m\">PQ &ne; QP</span>: matrix multiplication is not commutative.",
       "With <span class=\"m\">I<sub>2</sub> = "+MX("1 0;0 1")+"</span>, each row of P is unchanged by I<sub>2</sub>, so <span class=\"m\">PI<sub>2</sub> = P</span>."],
     ans:"PQ = "+MX("5 3;6 4")+" &nbsp; QP = "+MX("-1 -3;4 10")+" &nbsp; PI<sub>2</sub> = P"}
  ]
});

window.LA_DOCS.push({
  id: "sheet-2", tab: "ورقة 2", title: "Sheet 2 · Elimination", meta: "Linear Algebra · Dr. Manar · Sheet 2",
  mcq: [
    {id:"s2-m1", q:"Solve "+M("5x &minus; 2y = 16")+" , "+M("3x + 2y = 16")+" by elimination.", o:["(4, 2)","(2, 4)","(4, &minus;2)","(&minus;4, 2)"], a:0,
     why:"The coefficients of y are already opposites, so add: <span class=\"m\">8x = 32</span>, giving <span class=\"m\">x = 4</span>. Then <span class=\"m\">5(4) &minus; 2y = 16</span> gives <span class=\"m\">2y = 4</span>, so <span class=\"m\">y = 2</span>."},
    {id:"s2-m2", q:"Solve "+M("2x + 3y = 7")+" , "+M("5x &minus; 2y = 8")+".", o:["(1, 2)","(2, 1)","(2, &minus;1)","(3, 1)"], a:1,
     why:"Multiply the first by 2 and the second by 3: <span class=\"m\">4x + 6y = 14</span> and <span class=\"m\">15x &minus; 6y = 24</span>. Adding gives <span class=\"m\">19x = 38</span>, so <span class=\"m\">x = 2</span>; then <span class=\"m\">4 + 3y = 7</span> gives <span class=\"m\">y = 1</span>."},
    {id:"s2-m3", q:"Solve "+M("x + y + z = 6")+" , "+M("2x &minus; y + z = 3")+" , "+M("3x + 2y &minus; z = 4")+".", o:["(1, 2, 3)","(3, 2, 1)","(2, 1, 3)","(1, 3, 2)"], a:0,
     why:"(1) + (2) gives <span class=\"m\">3x + 2z = 9</span>; (2) + (3) gives <span class=\"m\">5x + y = 7</span>. Substituting <span class=\"m\">y = 7 &minus; 5x</span> and <span class=\"m\">z = 4x &minus; 1</span> into the first equation gives <span class=\"m\">11x = 11</span>, so <span class=\"m\">x = 1</span>, <span class=\"m\">z = 3</span>, <span class=\"m\">y = 2</span>."},
    {id:"s2-m4", q:"Solve "+M("4x + 3y = 18")+" , "+M("2x &minus; 5y = &minus;4")+".", o:["(3, 2)","(2, 3)","(3, &minus;2)","(1, 4)"], a:0,
     why:"Multiply the second equation by 2: <span class=\"m\">4x &minus; 10y = &minus;8</span>. Subtract it from the first: <span class=\"m\">13y = 26</span>, so <span class=\"m\">y = 2</span>, and <span class=\"m\">4x + 6 = 18</span> gives <span class=\"m\">x = 3</span>."}
  ],
  tf: [],
  essay: [
    {id:"s2-e1", q:"Solve "+M("2x + y &minus; z = 2")+" , "+M("x + 3y + 2z = 13")+" , "+M("3x + y + z = 8")+".", steps:[
      "Add (1) and (3) to remove z: <span class=\"m\">5x + 2y = 10</span> &nbsp;(4).",
      "Double (3) and subtract (2) to remove z again: <span class=\"m\">6x + 2y + 2z = 16</span> minus <span class=\"m\">x + 3y + 2z = 13</span> gives <span class=\"m\">5x &minus; y = 3</span> &nbsp;(5).",
      "Subtract (5) from (4): <span class=\"m\">3y = 7</span>, so <span class=\"m\">y = 7/3</span>. Then (5) gives <span class=\"m\">5x = 3 + 7/3 = 16/3</span>, so <span class=\"m\">x = 16/15</span>.",
      "Put both into (3): <span class=\"m\">3(16/15) + 7/3 + z = 8</span>, so <span class=\"m\">83/15 + z = 120/15</span> and <span class=\"m\">z = 37/15</span>.",
      "Check in (1): <span class=\"m\">32/15 + 35/15 &minus; 37/15 = 30/15 = 2</span>."],
     ans:"(x, y, z) = ("+FR(16,15)+", "+FR(7,3)+", "+FR(37,15)+")"},
    {id:"s2-e2", q:"Solve "+M("7x &minus; 3y = 15")+" , "+M("2x + 5y = 25")+".", steps:[
      "Multiply the first by 5 and the second by 3 so the y terms cancel: <span class=\"m\">35x &minus; 15y = 75</span> and <span class=\"m\">6x + 15y = 75</span>.",
      "Add: <span class=\"m\">41x = 150</span>, so <span class=\"m\">x = 150/41</span>.",
      "Back-substitute into the second: <span class=\"m\">2(150/41) + 5y = 25</span>, so <span class=\"m\">5y = 1025/41 &minus; 300/41 = 725/41</span> and <span class=\"m\">y = 145/41</span>.",
      "Check in the first: <span class=\"m\">1050/41 &minus; 435/41 = 615/41 = 15</span>."],
     ans:"(x, y) = ("+FR(150,41)+", "+FR(145,41)+")",
     note:"The coefficients do not cancel to whole numbers, so the exact fractions are the answer; do not round them."},
    {id:"s2-e3", q:"Solve "+M("x + 2y + z = 9")+" , "+M("2x &minus; y + 3z = 8")+" , "+M("3x + y &minus; z = 3")+".", steps:[
      "Add (1) and (3) to remove z: <span class=\"m\">4x + 3y = 12</span> &nbsp;(4).",
      "Triple (1) and subtract (2): <span class=\"m\">3x + 6y + 3z = 27</span> minus <span class=\"m\">2x &minus; y + 3z = 8</span> gives <span class=\"m\">x + 7y = 19</span> &nbsp;(5).",
      "From (5), <span class=\"m\">x = 19 &minus; 7y</span>. Substitute into (4): <span class=\"m\">76 &minus; 28y + 3y = 12</span>, so <span class=\"m\">25y = 64</span> and <span class=\"m\">y = 64/25</span>.",
      "Then <span class=\"m\">x = 19 &minus; 448/25 = 27/25</span>, and (1) gives <span class=\"m\">z = 9 &minus; 27/25 &minus; 128/25 = 70/25 = 14/5</span>.",
      "Check in (2): <span class=\"m\">54/25 &minus; 64/25 + 210/25 = 200/25 = 8</span>."],
     ans:"(x, y, z) = ("+FR(27,25)+", "+FR(64,25)+", "+FR(14,5)+")"},
    {id:"s2-e4", q:"Solve "+M("2x + 3y + z = 11")+" , "+M("x &minus; 2y + 2z = 0")+" , "+M("3x + y &minus; z = 2")+".", steps:[
      "The third equation gives <span class=\"m\">z = 3x + y &minus; 2</span>.",
      "Substitute into (1): <span class=\"m\">5x + 4y = 13</span> &nbsp;(4).",
      "Substitute into (2): <span class=\"m\">x &minus; 2y + 6x + 2y &minus; 4 = 0</span>, so <span class=\"m\">7x = 4</span> and <span class=\"m\">x = 4/7</span>.",
      "Then (4) gives <span class=\"m\">4y = 13 &minus; 20/7 = 71/7</span>, so <span class=\"m\">y = 71/28</span>, and <span class=\"m\">z = 12/7 + 71/28 &minus; 2 = 9/4</span>.",
      "Check in (1): <span class=\"m\">8/7 + 213/28 + 63/28 = 308/28 = 11</span>."],
     ans:"(x, y, z) = ("+FR(4,7)+", "+FR(71,28)+", "+FR(9,4)+")"}
  ]
});

window.LA_DOCS.push({
  id: "sheet-3", tab: "ورقة 3", title: "Sheet 3 · Row Operations &amp; Echelon Forms", meta: "Linear Algebra · Dr. Manar · Sheet 3",
  mcq: [
    {id:"s3-m1", q:"Solve "+M("x + 3y = 9")+" , "+M("2x &minus; y = 4")+" with an augmented matrix.", o:["(3, 2)","(2, 3)","(3, &minus;2)","(1, 3)"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &rarr; R<sub>2</sub> &minus; 2R<sub>1</sub></span> turns row 2 into <span class=\"m\">[0, &minus;7 | &minus;14]</span>, so <span class=\"m\">y = 2</span>; then <span class=\"m\">x + 6 = 9</span> gives <span class=\"m\">x = 3</span>."},
    {id:"s3-m2", q:"Solve "+M("3x + 2y = 12")+" , "+M("5x &minus; 2y = 4")+".", o:["(2, 3)","(3, 2)","(2, &minus;3)","(4, 0)"], a:0,
     why:"Adding removes y: <span class=\"m\">8x = 16</span>, so <span class=\"m\">x = 2</span>; then <span class=\"m\">6 + 2y = 12</span> gives <span class=\"m\">y = 3</span>."},
    {id:"s3-m3", q:"Convert "+AU("1 2 -1 | 2;2 4 1 | 7;3 6 0 | 9")+" to RREF.", o:[
       AU("1 2 0 | 3;0 0 1 | 1;0 0 0 | 0"), AU("1 2 0 | 3;0 0 1 | 1;0 0 0 | 1"), AU("1 2 -1 | 2;0 0 3 | 3;0 0 3 | 3"), AU("1 0 0 | 3;0 1 0 | 1;0 0 1 | 0")], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> and <span class=\"m\">R<sub>3</sub> &minus; 3R<sub>1</sub></span> both give <span class=\"m\">[0, 0, 3 | 3]</span>, so row 3 becomes all zeros; scale row 2 to <span class=\"m\">[0, 0, 1 | 1]</span> and clear above it. Pivot columns 1 and 3, free variable <span class=\"m\">x<sub>2</sub></span>."},
    {id:"s3-m4", q:"Solve "+M("x<sub>1</sub> + 2x<sub>2</sub> &minus; 3x<sub>3</sub> = 5")+" , "+M("2x<sub>1</sub> + 4x<sub>2</sub> &minus; 5x<sub>3</sub> = 12")+" in parametric form.", o:[
       "(11 &minus; 2t, t, 2)","(5 &minus; 2t, t, 3)","(2, t, 11 &minus; 2t)","No solution"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> gives <span class=\"m\">x<sub>3</sub> = 2</span>. Then <span class=\"m\">x<sub>1</sub> = 5 &minus; 2x<sub>2</sub> + 3(2) = 11 &minus; 2x<sub>2</sub></span> with <span class=\"m\">x<sub>2</sub> = t</span> free."},
    {id:"s3-m5", q:"Is "+M("x &minus; 2y + z = 3")+" , "+M("2x &minus; 4y + 2z = 8")+" , "+M("3x &minus; 5y + z = 10")+" consistent?", o:["No: row 2 gives 0 = 2","Yes, with a unique solution","Yes, with infinitely many solutions","Cannot be decided"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> gives <span class=\"m\">[0, 0, 0 | 2]</span>, that is <span class=\"m\">0 = 2</span>. A contradiction row means the system is inconsistent."},
    {id:"s3-m6", q:"For "+AU("1 3 0 2 | 5;0 0 1 4 | 1;0 0 0 0 | 0")+", which variables are free?", o:[M("x<sub>2</sub> and x<sub>4</sub>"),M("x<sub>1</sub> and x<sub>3</sub>"),M("x<sub>4</sub> only"),"None: the system is inconsistent"], a:0,
     why:"Pivots sit in columns 1 and 3, so <span class=\"m\">x<sub>1</sub></span> and <span class=\"m\">x<sub>3</sub></span> are basic. Columns 2 and 4 have no pivot, so <span class=\"m\">x<sub>2</sub></span> and <span class=\"m\">x<sub>4</sub></span> are free."},
    {id:"s3-m7", q:"For what k is "+M("x + 2y = 4")+" , "+M("2x + 4y = k")+" consistent?", o:[M("k = 8"),M("k = 4"),M("k &ne; 8"),"Every k"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> leaves <span class=\"m\">[0, 0 | k &minus; 8]</span>. Consistency needs <span class=\"m\">k &minus; 8 = 0</span>, so <span class=\"m\">k = 8</span>, and then there are infinitely many solutions."},
    {id:"s3-m8", q:"Solve "+M("4x + 3y = 18")+" , "+M("2x &minus; 5y = &minus;4")+".", o:["(3, 2)","(2, 3)","(3, &minus;2)","(&minus;3, 2)"], a:0,
     why:"Double the second: <span class=\"m\">4x &minus; 10y = &minus;8</span>. Subtract from the first: <span class=\"m\">13y = 26</span>, <span class=\"m\">y = 2</span>, and <span class=\"m\">4x = 12</span>, <span class=\"m\">x = 3</span>."},
    {id:"s3-m10", q:"For "+AU("1 h | 2;4 8 | 9")+", which values of h make the system consistent?", o:[M("h &ne; 2"),M("h = 2"),M("h = 4"),"No value of h"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 4R<sub>1</sub></span> gives <span class=\"m\">[0, 8 &minus; 4h | 1]</span>. The second row is then <span class=\"m\">(8 &minus; 4h)x<sub>2</sub> = 1</span>, which has a solution only when <span class=\"m\">8 &minus; 4h &ne; 0</span>, that is <span class=\"m\">h &ne; 2</span>. At <span class=\"m\">h = 2</span> it reads <span class=\"m\">0 = 1</span>."},
    {id:"s3-m11", q:"Is "+AU("1 0 3 0 | 2;0 1 2 0 | 5;0 0 0 1 | 4")+" in reduced row echelon form?", o:["Yes","No: a pivot is not 1","No: a pivot column has another non-zero entry","No: a zero row sits above a non-zero row"], a:0,
     why:"Every pivot is 1, each pivot is the only non-zero entry in its column, and the pivots step to the right as you go down. It satisfies REF and RREF."},
    {id:"s3-m12", q:"For "+M("x<sub>1</sub> + hx<sub>2</sub> = 3")+" , "+M("3x<sub>1</sub> + 6x<sub>2</sub> = 9")+", which h makes the system consistent?", o:["Every real h","Only h = 2","Only h &ne; 2","Only h = 3"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 3R<sub>1</sub></span> gives <span class=\"m\">(6 &minus; 3h)x<sub>2</sub> = 0</span>. That is satisfied for every h: <span class=\"m\">h = 2</span> gives a free variable and infinitely many solutions, any other h gives <span class=\"m\">x<sub>2</sub> = 0</span> and one solution."}
  ],
  tf: [],
  essay: [
    {id:"s3-e1", q:"Given A = "+MX("2 4 6;1 3 5")+", perform "+M("R<sub>1</sub> &rarr; (1/2)R<sub>1</sub>")+" then "+M("R<sub>2</sub> &rarr; R<sub>2</sub> &minus; R<sub>1</sub>")+".", steps:[
      "Scaling row 1 by 1/2: <span class=\"m\">[2, 4, 6] &rarr; [1, 2, 3]</span>.",
      "Now <span class=\"m\">R<sub>2</sub> &minus; R<sub>1</sub> = [1 &minus; 1, 3 &minus; 2, 5 &minus; 3] = [0, 1, 2]</span>."],
     ans:"Result = "+MX("1 2 3;0 1 2")},
    {id:"s3-e2", q:"Solve "+M("x + y + z = 6")+" , "+M("2x &minus; y + z = 3")+" , "+M("3x + 2y &minus; z = 4")+" by Gaussian elimination.", steps:[
      "Augmented matrix: "+AU("1 1 1 | 6;2 -1 1 | 3;3 2 -1 | 4")+".",
      "<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> and <span class=\"m\">R<sub>3</sub> &minus; 3R<sub>1</sub></span> give "+AU("1 1 1 | 6;0 -3 -1 | -9;0 -1 -4 | -14")+".",
      "<span class=\"m\">R<sub>2</sub> &rarr; &minus;(1/3)R<sub>2</sub></span> then <span class=\"m\">R<sub>3</sub> &rarr; R<sub>3</sub> + R<sub>2</sub></span> leaves <span class=\"m\">&minus;(11/3)z = &minus;11</span>, so <span class=\"m\">z = 3</span>.",
      "Back-substitute: <span class=\"m\">y + 1 = 3</span>, so <span class=\"m\">y = 2</span>, and <span class=\"m\">x + 2 + 3 = 6</span>, so <span class=\"m\">x = 1</span>."],
     ans:"(x, y, z) = (1, 2, 3)"},
    {id:"s3-e3", q:"Solve "+M("x + 2y + z = 8")+" , "+M("2x + 3y + 3z = 17")+" , "+M("3x + 5y + 2z = 19")+" using RREF.", steps:[
      "Start from "+AU("1 2 1 | 8;2 3 3 | 17;3 5 2 | 19")+". <span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> gives <span class=\"m\">[0, &minus;1, 1 | 1]</span>; <span class=\"m\">R<sub>3</sub> &minus; 3R<sub>1</sub></span> gives <span class=\"m\">[0, &minus;1, &minus;1 | &minus;5]</span>.",
      "<span class=\"m\">R<sub>2</sub> &rarr; &minus;R<sub>2</sub></span>: <span class=\"m\">[0, 1, &minus;1 | &minus;1]</span>. Then <span class=\"m\">R<sub>3</sub> + R<sub>2</sub></span>: <span class=\"m\">[0, 0, &minus;2 | &minus;6]</span>, so <span class=\"m\">z = 3</span>.",
      "Back-substitute: <span class=\"m\">y = &minus;1 + 3 = 2</span>, then <span class=\"m\">x = 8 &minus; 4 &minus; 3 = 1</span>."],
     ans:"(x, y, z) = (1, 2, 3)"},
    {id:"s3-e4", q:"Find the RREF and solution set of "+M("x + 2y + 3z = 4")+" , "+M("2x + 4y + 7z = 11")+" , "+M("3x + 6y + 10z = 15")+".", steps:[
      "Augmented matrix "+AU("1 2 3 | 4;2 4 7 | 11;3 6 10 | 15")+". <span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> gives <span class=\"m\">[0, 0, 1 | 3]</span>; <span class=\"m\">R<sub>3</sub> &minus; 3R<sub>1</sub></span> gives <span class=\"m\">[0, 0, 1 | 3]</span>.",
      "Subtract row 2 from row 3: <span class=\"m\">[0, 0, 0 | 0]</span>. Then <span class=\"m\">R<sub>1</sub> &minus; 3R<sub>2</sub></span> clears the entry above the pivot.",
      "The RREF is "+AU("1 2 0 | -5;0 0 1 | 3;0 0 0 | 0")+", so <span class=\"m\">z = 3</span> and <span class=\"m\">x = &minus;5 &minus; 2y</span> with <span class=\"m\">y = t</span> free."],
     ans:"(x, y, z) = (&minus;5 &minus; 2t, t, 3), t &isin; &#8477;"},
    {id:"s3-e5", q:"Solve "+M("2x<sub>1</sub> + x<sub>2</sub> &minus; z = 3")+" , "+M("x<sub>1</sub> &minus; y + 2z = 5")+" , "+M("3x<sub>1</sub> + 2y + z = 10")+".", steps:[
      "Add (1) and (2): <span class=\"m\">3x<sub>1</sub> + z = 8</span> &nbsp;(4), so <span class=\"m\">z = 8 &minus; 3x<sub>1</sub></span>.",
      "Double (2) and add (3): <span class=\"m\">5x<sub>1</sub> + 5z = 20</span> &nbsp;(5), so <span class=\"m\">x<sub>1</sub> + z = 4</span>.",
      "Substitute (4) into (5): <span class=\"m\">x<sub>1</sub> + 8 &minus; 3x<sub>1</sub> = 4</span>, so <span class=\"m\">x<sub>1</sub> = 2</span> and <span class=\"m\">z = 2</span>. Then (2) gives <span class=\"m\">2 &minus; y + 4 = 5</span>, so <span class=\"m\">y = 1</span>."],
     ans:"(x<sub>1</sub>, y, z) = (2, 1, 2)",
     note:"The sheet writes the first equation with <span class=\"m\">x<sub>2</sub></span> and the others with <span class=\"m\">y</span>. Read as the same variable: the three equations then have the solution above."},
    {id:"s3-e6", q:"Find the parametric solution of "+M("x<sub>1</sub> + 2x<sub>2</sub> &minus; x<sub>3</sub> + 3x<sub>4</sub> = 4")+" , "+M("2x<sub>1</sub> + 4x<sub>2</sub> &minus; x<sub>3</sub> + 7x<sub>4</sub> = 11")+".", steps:[
      "<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span>: <span class=\"m\">[0, 0, 1, 1 | 3]</span>, so <span class=\"m\">x<sub>3</sub> + x<sub>4</sub> = 3</span>.",
      "Pivot columns are 1 and 3, so <span class=\"m\">x<sub>2</sub> = s</span> and <span class=\"m\">x<sub>4</sub> = t</span> are free, and <span class=\"m\">x<sub>3</sub> = 3 &minus; t</span>.",
      "From row 1: <span class=\"m\">x<sub>1</sub> = 4 &minus; 2s + (3 &minus; t) &minus; 3t = 7 &minus; 2s &minus; 4t</span>."],
     ans:"(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub>) = (7 &minus; 2s &minus; 4t, s, 3 &minus; t, t)"},
    {id:"s3-e7", q:"Show that "+M("x + y &minus; 2z = 3")+" , "+M("2x + 2y &minus; 4z = 7")+" , "+M("3x + 3y &minus; 6z = 10")+" is inconsistent.", steps:[
      "The left side of the second equation is exactly twice the left side of the first, so multiplying (1) by 2 would give <span class=\"m\">2x + 2y &minus; 4z = 6</span>.",
      "Equation (2) claims the same left side equals 7. Subtracting gives <span class=\"m\">0 = 1</span>.",
      "The third equation is three times the first on the left, and would need <span class=\"m\">3x + 3y &minus; 6z = 9</span>, not 10: another contradiction."],
     ans:"No solution: 0 = 1",
     note:"In matrix terms, <span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> gives <span class=\"m\">[0, 0, 0 | 1]</span>."},
    {id:"s3-e8", q:"Solve "+M("7x &minus; 3y = 15")+" , "+M("2x + 5y = 25")+" by row reduction.", steps:[
      "Augmented matrix "+AU("7 -3 | 15;2 5 | 25")+". Swap rows so the smaller leading number is on top, or scale directly: <span class=\"m\">R<sub>1</sub> &rarr; (1/7)R<sub>1</sub></span> gives <span class=\"m\">x &minus; (3/7)y = 15/7</span>.",
      "Cleaner: multiply row 1 by 5 and row 2 by 3, then add: <span class=\"m\">35x &minus; 15y = 75</span> and <span class=\"m\">6x + 15y = 75</span>, so <span class=\"m\">41x = 150</span> and <span class=\"m\">x = 150/41</span>.",
      "Then <span class=\"m\">2(150/41) + 5y = 25</span> gives <span class=\"m\">y = 145/41</span>."],
     ans:"(x, y) = ("+FR(150,41)+", "+FR(145,41)+")",
     note:"The determinant is <span class=\"m\">7(5) &minus; (&minus;3)(2) = 41</span>, which is why the answer carries a denominator of 41."},
    {id:"s3-e9", q:"Use RREF to solve "+M("2x + 3y + z = 11")+" , "+M("x &minus; 2y + 2z = 0")+" , "+M("3x + y &minus; z = 2")+".", steps:[
      "From (3): <span class=\"m\">z = 3x + y &minus; 2</span>. Substituting into (1) gives <span class=\"m\">5x + 4y = 13</span> &nbsp;(4).",
      "Substituting into (2) gives <span class=\"m\">7x = 4</span>, so <span class=\"m\">x = 4/7</span>.",
      "Then (4) gives <span class=\"m\">y = 71/28</span>, and <span class=\"m\">z = 12/7 + 71/28 &minus; 2 = 9/4</span>."],
     ans:"(x, y, z) = ("+FR(4,7)+", "+FR(71,28)+", "+FR(9,4)+")"}
  ]
});

window.LA_DOCS.push({
  id: "sheet-4", tab: "ورقة 4", title: "Sheet 4 · Chapter 2 Matrices", meta: "Linear Algebra · Dr. Manar · Sheet 4",
  mcq: [
    {id:"s4-m1", q:"A = "+MX("2 -1;0 3")+", B = "+MX("1 4;5 -2")+". Find A + B.", o:[MX("3 3;5 1"),MX("1 -5;-5 5"),MX("2 -4;0 -6"),MX("3 3;5 -1")], a:0,
     why:"Add entry by entry: <span class=\"m\">2+1=3</span>, <span class=\"m\">&minus;1+4=3</span>, <span class=\"m\">0+5=5</span>, <span class=\"m\">3+(&minus;2)=1</span>."},
    {id:"s4-m2", q:"D = "+MX("1 2;3 7")+". Find D<sup>&minus;1</sup>.", o:[MX("7 -2;-3 1"),MX("7 2;3 1"),MX("-7 2;3 -1"),MX("1/7 1/2;1/3 1/7")], a:0,
     why:"<span class=\"m\">det(D) = 7 &minus; 6 = 1</span>, so <span class=\"m\">D<sup>&minus;1</sup> = (1/1)[[7, &minus;2], [&minus;3, 1]]</span>: swap the diagonal entries and change the sign of the other two."},
    {id:"s4-m3", q:"Which elementary matrix performs "+M("R<sub>1</sub> &harr; R<sub>2</sub>")+"?", o:[MX("0 1;1 0"),MX("1 0;0 1"),MX("1 0;-1 1"),MX("0 1;-1 0")], a:0,
     why:"Applying <span class=\"m\">R<sub>1</sub> &harr; R<sub>2</sub></span> to <span class=\"m\">I<sub>2</sub></span> swaps its two rows, which gives the anti-diagonal matrix."},
    {id:"s4-m4", q:"A = "+MX("2 1;1 3")+", E = "+MX("1 0;-2 1")+". Find EA.", o:[MX("2 1;-3 1"),MX("2 1;-2 3"),MX("2 1;3 1"),MX("0 1;-3 1")], a:0,
     why:"E is the elementary matrix for <span class=\"m\">R<sub>2</sub> &rarr; R<sub>2</sub> &minus; 2R<sub>1</sub></span>: row 2 becomes <span class=\"m\">[1 &minus; 4, 3 &minus; 2] = [&minus;3, 1]</span>, and row 1 is untouched."},
    {id:"s4-m5", q:"A is "+M("2 &times; 3")+" and B is "+M("3 &times; 4")+". What do you know about the products?", o:["AB is 2 &times; 4; BA is not defined","AB is 3 &times; 3; BA is 4 &times; 2","Both are defined","Neither is defined"], a:0,
     why:"For AB the inner numbers are 3 and 3, so it exists with order <span class=\"m\">2 &times; 4</span>. For BA the inner numbers are 4 and 2, which do not match, so BA does not exist."},
    {id:"s4-m6", q:"A = "+MX("4 0 -1;2 3 5")+", B = "+MX("1 2 0;-2 1 4")+". Find 2A &minus; B.", o:[MX("7 -2 -2;6 5 6"),MX("9 2 -2;-2 5 6"),MX("7 2 -2;6 5 6"),MX("7 -2 -2;6 5 14")], a:0,
     why:"<span class=\"m\">2A = [[8, 0, &minus;2], [4, 6, 10]]</span>. Subtracting B: <span class=\"m\">8&minus;1=7</span>, <span class=\"m\">0&minus;2=&minus;2</span>, <span class=\"m\">&minus;2&minus;0=&minus;2</span>; <span class=\"m\">4&minus;(&minus;2)=6</span>, <span class=\"m\">6&minus;1=5</span>, <span class=\"m\">10&minus;4=6</span>."},
    {id:"s4-m7", q:"A = "+MX("4 1;7 2")+". Find A<sup>&minus;1</sup>.", o:[MX("2 -1;-7 4"),MX("2 1;7 4"),MX("-2 1;7 -4"),MX("4 -1;-7 2")], a:0,
     why:"<span class=\"m\">det(A) = 8 &minus; 7 = 1</span>, so the inverse is <span class=\"m\">[[2, &minus;1], [&minus;7, 4]]</span>."},
    {id:"s4-m8", q:"Which elementary matrix performs "+M("R<sub>2</sub> &rarr; R<sub>2</sub> &minus; 4R<sub>1</sub>")+"?", o:[MX("1 0;-4 1"),MX("1 0;4 1"),MX("1 -4;0 1"),MX("4 0;0 1")], a:0,
     why:"Start from <span class=\"m\">I<sub>2</sub></span> and apply the operation to it: row 2 of the identity becomes <span class=\"m\">[0 &minus; 4(1), 1 &minus; 4(0)] = [&minus;4, 1]</span>."},
    {id:"s4-m9", q:"P = "+MX("1 0;2 1")+", Q = "+MX("3 1;0 2")+". Find PQ.", o:[MX("3 1;6 4"),MX("5 1;4 2"),MX("3 1;6 2"),MX("3 1;0 4")], a:0,
     why:"Row 1 of P is <span class=\"m\">[1, 0]</span>, so it copies row 1 of Q: <span class=\"m\">[3, 1]</span>. Row 2 is <span class=\"m\">[2, 1]</span>: <span class=\"m\">2(3)+1(0)=6</span> and <span class=\"m\">2(1)+1(2)=4</span>."}
  ],
  tf: [
    {id:"s4-t1", q:"For A = "+MX("1 2;0 1")+" and B = "+MX("2 1;3 0")+", AB = BA.", a:false,
     why:"<span class=\"m\">AB = [[8, 1], [3, 0]]</span> while <span class=\"m\">BA = [[2, 5], [3, 6]]</span>. The two products are different, so they are not equal."},
    {id:"s4-t2", q:M("C = [[3, 2], [6, 4]]")+" has an inverse.", a:false,
     why:"<span class=\"m\">det(C) = 12 &minus; 12 = 0</span>. Row 2 is twice row 1, so C is singular and has no inverse."},
    {id:"s4-t3", q:M("B = [[2, 6], [1, 3]]")+" has an inverse.", a:false,
     why:"<span class=\"m\">det(B) = 6 &minus; 6 = 0</span>, so B is singular: row 1 is twice row 2."},
    {id:"s4-t4", q:M("A = [[1, 2], [2, 4]]")+" is invertible.", a:false,
     why:"<span class=\"m\">det(A) = 4 &minus; 4 = 0</span>. In the augmented matrix <span class=\"m\">[A | I]</span> the left side reduces to a row of zeros, so no inverse exists."},
    {id:"s4-t5", q:"If A is "+M("3 &times; 2")+" and B is "+M("2 &times; 5")+", then BA is defined.", a:false,
     why:"BA would need B's 5 columns to match A's 3 rows. They do not, so BA does not exist; only AB (order <span class=\"m\">3 &times; 5</span>) is defined."}
  ],
  essay: [
    {id:"s4-e1", q:"A = "+MX("2 -1;0 3")+", B = "+MX("1 4;5 -2")+". Find A + B, A &minus; B, 3A and A<sup>T</sup>.", steps:[
      "A + B: add entry by entry: <span class=\"m\">[[3, 3], [5, 1]]</span>.",
      "A &minus; B: subtract entry by entry: <span class=\"m\">[[1, &minus;5], [&minus;5, 5]]</span>.",
      "3A: multiply every entry by 3: <span class=\"m\">[[6, &minus;3], [0, 9]]</span>.",
      "A<sup>T</sup>: rows become columns: <span class=\"m\">[[2, 0], [&minus;1, 3]]</span>."],
     ans:"A+B = "+MX("3 3;5 1")+" &nbsp; A&minus;B = "+MX("1 -5;-5 5")+" &nbsp; 3A = "+MX("6 -3;0 9")+" &nbsp; A<sup>T</sup> = "+MX("2 0;-1 3")},
    {id:"s4-e2", q:"Explain why matrix multiplication is not commutative in general.", steps:[
      "Multiplying AB means: each row of A is combined with each column of B. The entry <span class=\"m\">c<sub>ij</sub></span> pairs row i of A with column j of B; in BA the pairing is a different one, row i of B with column j of A.",
      "The two products can even have different orders. If A is <span class=\"m\">2 &times; 3</span> and B is <span class=\"m\">3 &times; 2</span>, AB is <span class=\"m\">2 &times; 2</span> and BA is <span class=\"m\">3 &times; 3</span>, so they cannot be equal.",
      "Even when both are square and both exist, the numbers generally differ: with A = <span class=\"m\">[[1, 2], [0, 1]]</span> and B = <span class=\"m\">[[2, 1], [3, 0]]</span>, AB = <span class=\"m\">[[8, 1], [3, 0]]</span> but BA = <span class=\"m\">[[2, 5], [3, 6]]</span>.",
      "So order matters, which is exactly what \"not commutative\" means. Products that do commute are the exception, not the rule."],
     ans:"AB pairs rows of A with columns of B, BA pairs rows of B with columns of A: different pairings, different answers."},
    {id:"s4-e3", q:"Use the augmented-matrix algorithm to find the inverse of A = "+MX("1 1;2 3")+".", steps:[
      "Start with "+AU("1 1 | 1 0;2 3 | 0 1")+".",
      "<span class=\"m\">R<sub>2</sub> &rarr; R<sub>2</sub> &minus; 2R<sub>1</sub></span>: "+AU("1 1 | 1 0;0 1 | -2 1")+".",
      "<span class=\"m\">R<sub>1</sub> &rarr; R<sub>1</sub> &minus; R<sub>2</sub></span>: "+AU("1 0 | 3 -1;0 1 | -2 1")+".",
      "The left side is now I, so the right side is the inverse. Check: <span class=\"m\">[[1, 1], [2, 3]][[3, &minus;1], [&minus;2, 1]] = [[1, 0], [0, 1]]</span>."],
     ans:"A<sup>&minus;1</sup> = "+MX("3 -1;-2 1")},
    {id:"s4-e4", q:"A = "+MX("4 0 -1;2 3 5")+", B = "+MX("1 2 0;-2 1 4")+". Find A + B, 2A &minus; B and A<sup>T</sup>.", steps:[
      "A + B: <span class=\"m\">[[5, 2, &minus;1], [0, 4, 9]]</span>.",
      "2A = <span class=\"m\">[[8, 0, &minus;2], [4, 6, 10]]</span>; subtract B entry by entry: <span class=\"m\">[[7, &minus;2, &minus;2], [6, 5, 6]]</span>.",
      "A is <span class=\"m\">2 &times; 3</span>, so A<sup>T</sup> is <span class=\"m\">3 &times; 2</span>: <span class=\"m\">[[4, 2], [0, 3], [&minus;1, 5]]</span>."],
     ans:"A+B = "+MX("5 2 -1;0 4 9")+" &nbsp; 2A&minus;B = "+MX("7 -2 -2;6 5 6")+" &nbsp; A<sup>T</sup> = "+MX("4 2;0 3;-1 5")},
    {id:"s4-e5", q:"If A and B are invertible, write the formula for (AB)<sup>&minus;1</sup> and explain why the order is reversed.", steps:[
      "Claim: <span class=\"m\">(AB)<sup>&minus;1</sup> = B<sup>&minus;1</sup>A<sup>&minus;1</sup></span>.",
      "Check by multiplying: <span class=\"m\">(AB)(B<sup>&minus;1</sup>A<sup>&minus;1</sup>) = A(BB<sup>&minus;1</sup>)A<sup>&minus;1</sup> = AIA<sup>&minus;1</sup> = AA<sup>&minus;1</sup> = I</span>, using associativity.",
      "The same product the other way round also gives I, so <span class=\"m\">B<sup>&minus;1</sup>A<sup>&minus;1</sup></span> really is the inverse of AB.",
      "The order must reverse because you have to undo the last operation first: B is applied after A, so B<sup>&minus;1</sup> comes first."],
     ans:"(AB)<sup>&minus;1</sup> = B<sup>&minus;1</sup>A<sup>&minus;1</sup>",
     note:"This needs both A and B to be invertible; the formula is not available if either determinant is zero."},
    {id:"s4-e6", q:"Use Gauss&ndash;Jordan elimination to find the inverse of A = "+MX("2 1;1 1")+".", steps:[
      "Start with "+AU("2 1 | 1 0;1 1 | 0 1")+".",
      "Scale <span class=\"m\">R<sub>1</sub> &rarr; (1/2)R<sub>1</sub></span>: "+AU("1 1/2 | 1/2 0;1 1 | 0 1")+".",
      "<span class=\"m\">R<sub>2</sub> &rarr; R<sub>2</sub> &minus; R<sub>1</sub></span>: "+AU("1 1/2 | 1/2 0;0 1/2 | -1/2 1")+". Then <span class=\"m\">R<sub>2</sub> &rarr; 2R<sub>2</sub></span>: "+AU("1 1/2 | 1/2 0;0 1 | -1 2")+".",
      "<span class=\"m\">R<sub>1</sub> &rarr; R<sub>1</sub> &minus; (1/2)R<sub>2</sub></span>: "+AU("1 0 | 1 -1;0 1 | -1 2")+"."],
     ans:"A<sup>&minus;1</sup> = "+MX("1 -1;-1 2"),
     note:"Check: <span class=\"m\">det(A) = 1</span>, and the 2&times;2 formula gives <span class=\"m\">[[1, &minus;1], [&minus;1, 2]]</span> as well."},
    {id:"s4-e7", q:"Use Gauss&ndash;Jordan elimination to decide whether A = "+MX("1 2;2 4")+" is invertible.", steps:[
      "Start with "+AU("1 2 | 1 0;2 4 | 0 1")+".",
      "<span class=\"m\">R<sub>2</sub> &rarr; R<sub>2</sub> &minus; 2R<sub>1</sub></span>: "+AU("1 2 | 1 0;0 0 | -2 1")+".",
      "The left side now has a row of zeros and can never become the identity, no matter which operations follow.",
      "So the algorithm fails, which is the same statement as <span class=\"m\">det(A) = 4 &minus; 4 = 0</span>."],
     ans:"A is not invertible (singular)"}
  ]
});

window.LA_DOCS.push({
  id: "sheet-5", tab: "ورقة 5", title: "Sheet 5 · Homogeneous &amp; Nonhomogeneous", meta: "Linear Algebra · Dr. Manar · Sheet 5",
  mcq: [
    {id:"s5-m1", q:"Solve "+M("x + y = 0")+" , "+M("x &minus; y = 0")+".", o:["(0, 0) only","(t, t)","(t, &minus;t)","No solution"], a:0,
     why:"Adding gives <span class=\"m\">2x = 0</span>, so <span class=\"m\">x = 0</span> and then <span class=\"m\">y = 0</span>. The two lines cross only at the origin, so the trivial solution is the only one."},
    {id:"s5-m2", q:"Solve "+M("x &minus; 2y = 0")+" , "+M("2x &minus; 4y = 0")+".", o:["(2t, t)","(0, 0) only","(t, 2t)","No solution"], a:0,
     why:"The second equation is twice the first, so there is one independent equation: <span class=\"m\">x = 2y</span>. With <span class=\"m\">y = t</span> free, every solution is <span class=\"m\">(2t, t)</span>."},
    {id:"s5-m3", q:"Solve "+M("x + y = 7")+" , "+M("x &minus; y = 1")+".", o:["(4, 3)","(3, 4)","(7, 0)","(5, 2)"], a:0,
     why:"Adding gives <span class=\"m\">2x = 8</span>, so <span class=\"m\">x = 4</span>, and then <span class=\"m\">y = 3</span>. It is nonhomogeneous and has a unique solution."},
    {id:"s5-m4", q:"Solve "+M("2x + y = 5")+" , "+M("x + y = 4")+".", o:["(1, 3)","(3, 1)","(2, 1)","(4, &minus;3)"], a:0,
     why:"Subtracting the second from the first gives <span class=\"m\">x = 1</span>, and then <span class=\"m\">1 + y = 4</span> gives <span class=\"m\">y = 3</span>."},
    {id:"s5-m5", q:"Solve "+M("x + 2y = 6")+" , "+M("2x + 4y = 12")+".", o:["(6 &minus; 2t, t)","(3, 0) only","(t, 6 &minus; 2t)","No solution"], a:0,
     why:"The second equation is twice the first, so the lines coincide. <span class=\"m\">x = 6 &minus; 2y</span> with <span class=\"m\">y = t</span> gives <span class=\"m\">(6 &minus; 2t, t)</span>."},
    {id:"s5-m6", q:"How many solutions does "+M("x + y = 3")+" , "+M("2x + 2y = 8")+" have?", o:["None","Exactly one","Infinitely many","Exactly two"], a:0,
     why:"Doubling the first gives <span class=\"m\">2x + 2y = 6</span>, but the second says 8. Subtracting, <span class=\"m\">0 = 2</span>: the lines are parallel and the system is inconsistent."},
    {id:"s5-m7", q:"Solve "+M("x + y = 4")+" , "+M("2x &minus; y = 2")+" with an augmented matrix.", o:["(2, 2)","(2, &minus;2)","(3, 1)","(1, 3)"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> + R<sub>1</sub></span> gives <span class=\"m\">3x = 6</span>, so <span class=\"m\">x = 2</span> and <span class=\"m\">y = 2</span>."},
    {id:"s5-m8", q:"Solve "+M("x + 2y = 0")+" , "+M("2x + 4y = 0")+" by row operations.", o:["(&minus;2t, t)","(0, 0) only","(2t, t)","No solution"], a:0,
     why:"Row 2 is twice row 1, so it reduces to a zero row. One equation, two unknowns: <span class=\"m\">x = &minus;2y</span>, giving <span class=\"m\">(&minus;2t, t)</span>."},
    {id:"s5-m9", q:"Classify "+M("x + y = 2")+" , "+M("2x + 2y = 5")+" using row operations.", o:["Inconsistent, no solution","Unique solution","Infinitely many solutions","Homogeneous"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> gives <span class=\"m\">[0, 0 | 1]</span>, that is <span class=\"m\">0 = 1</span>. A contradiction row means no solution."},
    {id:"s5-m10", q:"Solve "+M("x + y = 9")+" , "+M("x &minus; y = 3")+".", o:["(6, 3)","(3, 6)","(9, 0)","(5, 4)"], a:0,
     why:"Adding: <span class=\"m\">2x = 12</span>, so <span class=\"m\">x = 6</span>; then <span class=\"m\">y = 3</span>."},
    {id:"s5-m11", q:"Solve "+M("3x + y = 10")+" , "+M("x + y = 6")+".", o:["(2, 4)","(4, 2)","(3, 1)","(1, 5)"], a:0,
     why:"Subtract the second from the first: <span class=\"m\">2x = 4</span>, so <span class=\"m\">x = 2</span>; then <span class=\"m\">y = 4</span>."}
  ],
  tf: [
    {id:"s5-t1", q:M("x + 3y = 0")+" , "+M("2x &minus; y = 0")+" is a homogeneous system.", a:true,
     why:"Both right-hand sides are zero, which is the definition of homogeneous."},
    {id:"s5-t2", q:M("2x &minus; y = 4")+" , "+M("x + y = 0")+" is a homogeneous system.", a:false,
     why:"The first right-hand side is 4, not zero, so the system is nonhomogeneous."},
    {id:"s5-t3", q:M("2x + y = 0")+" , "+M("4x &minus; y = 0")+" has only the trivial solution.", a:true,
     why:"From the first, <span class=\"m\">y = &minus;2x</span>; substituting into the second gives <span class=\"m\">4x + 2x = 6x = 0</span>, so <span class=\"m\">x = 0</span> and <span class=\"m\">y = 0</span>."},
    {id:"s5-t4", q:M("x + y + z = 0")+", "+M("x &minus; y = 0")+", "+M("z &minus; 2y = 0")+" has only the trivial solution.", a:true,
     why:"<span class=\"m\">x = y</span> and <span class=\"m\">z = 2y</span>; the first equation becomes <span class=\"m\">4y = 0</span>, so <span class=\"m\">y = 0</span> and everything is zero."},
    {id:"s5-t5", q:M("x + 3y = 0")+", "+M("2x &minus; y = 0")+" has infinitely many solutions.", a:false,
     why:"Solving gives <span class=\"m\">x = &minus;3y</span> and then <span class=\"m\">&minus;7y = 0</span>, so only <span class=\"m\">(0, 0)</span>. The determinant <span class=\"m\">(1)(&minus;1) &minus; (3)(2) = &minus;7</span> is not zero, so the lines cross once."},
    {id:"s5-t6", q:M("2x &minus; 4y = 0")+", "+M("x &minus; 2y = 0")+" has infinitely many solutions.", a:true,
     why:"The equations are the same line. <span class=\"m\">x = 2y</span> with <span class=\"m\">y = t</span> free gives <span class=\"m\">(2t, t)</span>."},
    {id:"s5-t7", q:M("2x + 4y = 8")+", "+M("x + 2y = 4")+" has infinitely many solutions.", a:true,
     why:"Dividing the first by 2 gives exactly the second, so the lines coincide and there is a free variable."},
    {id:"s5-t8", q:M("x &minus; y = 1")+", "+M("2x &minus; 2y = 5")+" has no solution.", a:true,
     why:"Doubling the first gives <span class=\"m\">2x &minus; 2y = 2</span>, while the second says 5. Subtracting, <span class=\"m\">0 = 3</span>: inconsistent."}
  ],
  essay: [
    {id:"s5-e1", q:"Write the system "+M("2x + y = 3")+" , "+M("x &minus; y = 0")+" in the form AX = B, and classify it.", steps:[
      "The coefficient matrix takes the coefficients in order: <span class=\"m\">A = [[2, 1], [1, &minus;1]]</span>.",
      "The variable vector is <span class=\"m\">X = [x, y]</span> and the constant vector is <span class=\"m\">B = [3, 0]</span>.",
      "B is not the zero vector, so the system is nonhomogeneous.",
      "It has a unique solution: <span class=\"m\">x = y</span> from the second equation, then <span class=\"m\">3x = 3</span>, so <span class=\"m\">x = y = 1</span>."],
     ans:"AX = B with A = "+MX("2 1;1 -1")+", B = [3, 0]<sup>T</sup>; nonhomogeneous, unique solution (1, 1)"},
    {id:"s5-e2", q:"Solve the homogeneous system "+M("x + y + z = 0")+", "+M("2x + 2y + 2z = 0")+", "+M("x &minus; y = 0")+".", steps:[
      "The second equation is twice the first, so it adds nothing; drop it.",
      "The third gives <span class=\"m\">x = y</span>. Substitute into the first: <span class=\"m\">y + y + z = 0</span>, so <span class=\"m\">z = &minus;2y</span>.",
      "With <span class=\"m\">y = t</span> free, the solution set is <span class=\"m\">(t, t, &minus;2t)</span>.",
      "Check: <span class=\"m\">t + t &minus; 2t = 0</span>, and <span class=\"m\">t &minus; t = 0</span>."],
     ans:"(x, y, z) = (t, t, &minus;2t), t &isin; &#8477;"},
    {id:"s5-e3", q:"Solve the homogeneous system "+M("2x + y &minus; z = 0")+", "+M("x &minus; y + z = 0")+", "+M("3x + 2z = 0")+".", steps:[
      "Add the first two equations: <span class=\"m\">3x = 0</span>, so <span class=\"m\">x = 0</span>.",
      "The third equation then gives <span class=\"m\">2z = 0</span>, so <span class=\"m\">z = 0</span>.",
      "The second equation gives <span class=\"m\">y = x + z = 0</span>.",
      "Check in the first: <span class=\"m\">0 + 0 &minus; 0 = 0</span>."],
     ans:"(x, y, z) = (0, 0, 0): only the trivial solution"},
    {id:"s5-e4", q:"Why does every homogeneous system have at least one solution?", steps:[
      "Set every variable to zero. Each left-hand side becomes <span class=\"m\">0</span>, and each right-hand side is already <span class=\"m\">0</span>.",
      "So the zero vector satisfies every equation at once, which is exactly what \"a solution\" means.",
      "The zero vector is therefore always a solution, called the trivial one; a homogeneous system is never inconsistent."],
     ans:"Because the zero vector always satisfies AX = 0."},
    {id:"s5-e5", q:"Can a homogeneous system have infinitely many solutions? Give an example.", steps:[
      "Yes. A homogeneous system with more unknowns than independent equations has a free variable, and a free variable in a consistent system means infinitely many solutions.",
      "Example: <span class=\"m\">x + 2y = 0</span> and <span class=\"m\">2x + 4y = 0</span>. The second is twice the first.",
      "Solving: <span class=\"m\">x = &minus;2y</span>, and with <span class=\"m\">y = t</span> the solutions are <span class=\"m\">(&minus;2t, t)</span> for every real <span class=\"m\">t</span>.",
      "<span class=\"m\">t = 0</span> is the trivial solution; every other <span class=\"m\">t</span> is a non-trivial one."],
     ans:"Yes: x + 2y = 0, 2x + 4y = 0 has the solutions (&minus;2t, t)."},
    {id:"s5-e6", q:"Can a nonhomogeneous system have no solution? Give an example.", steps:[
      "Yes. If the equations demand the same left-hand side with different right-hand sides, they contradict each other.",
      "Example: <span class=\"m\">x + y = 2</span> and <span class=\"m\">2x + 2y = 5</span>.",
      "Doubling the first gives <span class=\"m\">2x + 2y = 4</span>, but the second says 5, so subtracting gives <span class=\"m\">0 = 1</span>.",
      "In matrix form the row reduction produces <span class=\"m\">[0, 0 | 1]</span>, the signature of an inconsistent system."],
     ans:"Yes: x + y = 2, 2x + 2y = 5 has no solution."},
    {id:"s5-e7", q:"Explain the meaning of the rows "+M("[0 &nbsp;0 &nbsp;0 | 0]")+" and "+M("[0 &nbsp;0 &nbsp;0 | 5]")+" in an echelon form.", steps:[
      "<span class=\"m\">[0, 0, 0 | 0]</span> is the equation <span class=\"m\">0x<sub>1</sub> + 0x<sub>2</sub> + 0x<sub>3</sub> = 0</span>, that is <span class=\"m\">0 = 0</span>. It is true for every choice of variables, so it places no restriction and the row is simply dropped.",
      "<span class=\"m\">[0, 0, 0 | 5]</span> is <span class=\"m\">0 = 5</span>, which is false whatever the variables are. No values can satisfy it, so the whole system is inconsistent and has no solution.",
      "The first row means a free variable may exist; the second means the system has no solutions at all."],
     ans:"0 = 0 adds nothing; 0 = 5 makes the system inconsistent."}
  ]
});

window.LA_DOCS.push({
  id: "sheet-6", tab: "ورقة 6", title: "Sheet 6 · Determinants", meta: "Linear Algebra · Dr. Manar · Sheet 6",
  mcq: [
    {id:"s6-m1", q:"Find det(A) for A = "+MX("3 2;1 5")+".", o:["13","17","&minus;13","15"], a:0,
     why:"<span class=\"m\">det = (3)(5) &minus; (2)(1) = 15 &minus; 2 = 13</span>."},
    {id:"s6-m2", q:"Evaluate det(B) for B = "+MX("1 2 0;3 1 2;0 4 1")+".", o:["&minus;13","13","&minus;7","5"], a:0,
     why:"Expand along row 1: <span class=\"m\">1(1&minus;8) &minus; 2(3&minus;0) + 0 = &minus;7 &minus; 6 = &minus;13</span>."},
    {id:"s6-m3", q:"Find the cofactor C<sub>12</sub> for C = "+MX("2 1 3;0 4 5;1 2 1")+".", o:["5","&minus;5","1","&minus;1"], a:0,
     why:"<span class=\"m\">M<sub>12</sub> = det[[0, 5], [1, 1]] = 0 &minus; 5 = &minus;5</span>, and the sign of position (1,2) is negative, so <span class=\"m\">C<sub>12</sub> = &minus;(&minus;5) = 5</span>."},
    {id:"s6-m4", q:"Evaluate by row reduction: A = "+MX("1 2 1;2 4 3;1 1 2")+".", o:["1","&minus;1","3","0"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub> = [0, 0, 1]</span> and <span class=\"m\">R<sub>3</sub> &minus; R<sub>1</sub> = [0, &minus;1, 1]</span>; no swaps or scalings, so the determinant is unchanged. Expanding the result gives <span class=\"m\">1(0 &minus; (&minus;1)) = 1</span>."},
    {id:"s6-m5", q:"Find det(B) for B = "+MX("2 1 3;0 4 2;0 0 5")+".", o:["40","11","30","10"], a:0,
     why:"B is upper triangular, so the determinant is the product of the main diagonal: <span class=\"m\">2 &times; 4 &times; 5 = 40</span>."},
    {id:"s6-m6", q:"Evaluate C = "+MX("0 1 2;1 2 3;2 1 0")+" using row operations.", o:["0","2","&minus;4","6"], a:0,
     why:"Expand along row 1: <span class=\"m\">0 &minus; 1(0&minus;6) + 2(1&minus;4) = 6 &minus; 6 = 0</span>. Row 1 plus row 3 equals twice row 2, so the rows are dependent and the determinant must be 0."},
    {id:"s6-m7", q:"If det(A) = 4 and A is "+M("3 &times; 3")+", find det(2A).", o:["32","8","12","64"], a:0,
     why:"<span class=\"m\">det(kA) = k<sup>n</sup>det(A)</span> with <span class=\"m\">n = 3</span>: <span class=\"m\">2<sup>3</sup>(4) = 32</span>. The scalar is raised to the order of the matrix, not left as 2."},
    {id:"s6-m8", q:"If det(A) = 5 and det(B) = 3, find det(AB).", o:["15","8","5/3","2"], a:0,
     why:"For square matrices of the same order, <span class=\"m\">det(AB) = det(A)det(B) = 5 &times; 3 = 15</span>."},
    {id:"s6-m9", q:"If det(A) = &minus;2, find det(A<sup>&minus;1</sup>).", o:[FR(1,"&minus;2"),"2","&minus;2","4"], a:0,
     why:"<span class=\"m\">det(A<sup>&minus;1</sup>) = 1/det(A) = 1/(&minus;2) = &minus;1/2</span>."},
    {id:"s6-m10", q:"Find A<sup>&minus;1</sup> for A = "+MX("2 1;3 2")+" using the 2&times;2 formula.", o:[MX("2 -1;-3 2"),MX("2 1;3 2"),MX("-2 1;3 -2"),MX("2 -3;-1 2")], a:0,
     why:"<span class=\"m\">det(A) = 4 &minus; 3 = 1</span>, so <span class=\"m\">A<sup>&minus;1</sup> = [[2, &minus;1], [&minus;3, 2]]</span>: swap the diagonal, negate the off-diagonal entries."},
    {id:"s6-m11", q:"Evaluate by cofactor expansion: A = "+MX("2 0 1;3 1 2;1 4 0")+".", o:["&minus;5","5","&minus;11","3"], a:0,
     why:"Expand along row 1: <span class=\"m\">2(1(0) &minus; 2(4)) &minus; 0 + 1(3(4) &minus; 1(1)) = 2(&minus;8) + 11 = &minus;5</span>."},
    {id:"s6-m12", q:"Evaluate by expanding along a suitable row or column: B = "+MX("1 0 2;0 3 1;2 1 1")+".", o:["&minus;10","10","&minus;6","6"], a:0,
     why:"Row 1 has a zero, so expand along it: <span class=\"m\">1(3&minus;1) &minus; 0 + 2(0 &minus; 6) = 2 &minus; 12 = &minus;10</span>."},
    {id:"s6-m13", q:"For C = "+MX("1 2 3;0 2 1;4 0 5")+", find M<sub>23</sub> and C<sub>23</sub>.", o:[M("M<sub>23</sub> = &minus;8, C<sub>23</sub> = 8"),M("M<sub>23</sub> = 8, C<sub>23</sub> = &minus;8"),M("M<sub>23</sub> = &minus;8, C<sub>23</sub> = &minus;8"),M("M<sub>23</sub> = 0, C<sub>23</sub> = 0")], a:0,
     why:"Delete row 2 and column 3: <span class=\"m\">M<sub>23</sub> = det[[1, 2], [4, 0]] = 0 &minus; 8 = &minus;8</span>. The sign at (2,3) is negative, so <span class=\"m\">C<sub>23</sub> = &minus;(&minus;8) = 8</span>."},
    {id:"s6-m14", q:"Evaluate using row reduction: A = "+MX("1 2 0;2 5 1;1 1 1")+".", o:["2","&minus;2","1","0"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub> = [0, 1, 1]</span> and <span class=\"m\">R<sub>3</sub> &minus; R<sub>1</sub> = [0, &minus;1, 1]</span>. Expanding along column 1: <span class=\"m\">1(1 + 1) = 2</span>."},
    {id:"s6-m15", q:"A is "+M("4 &times; 4")+" with det(A) = &minus;3. Find det(2A).", o:["&minus;48","&minus;6","&minus;24","24"], a:0,
     why:"<span class=\"m\">det(2A) = 2<sup>4</sup>(&minus;3) = 16 &times; (&minus;3) = &minus;48</span>. With order 4 the factor is 16, not 2."},
    {id:"s6-m16", q:"If det(A) = 6 and det(B) = &minus;2, find det(AB) and det((AB)<sup>&minus;1</sup>).", o:[
       "det(AB) = &minus;12, det((AB)<sup>&minus;1</sup>) = &minus;1/12","det(AB) = 4, det((AB)<sup>&minus;1</sup>) = 1/4","det(AB) = &minus;12, det((AB)<sup>&minus;1</sup>) = 12","det(AB) = &minus;3, det((AB)<sup>&minus;1</sup>) = &minus;1/3"], a:0,
     why:"<span class=\"m\">det(AB) = 6 &times; (&minus;2) = &minus;12</span>, and the determinant of an inverse is the reciprocal: <span class=\"m\">1/(&minus;12) = &minus;1/12</span>."},
    {id:"s6-m17", q:"Find the inverse of A = "+MX("1 2;3 5")+" using cofactors.", o:[MX("-5 2;3 -1"),MX("5 -2;-3 1"),MX("-5 -2;-3 -1"),MX("1/5 2/5;3/5 1/5")], a:0,
     why:"<span class=\"m\">det(A) = 5 &minus; 6 = &minus;1</span>. The adjugate is <span class=\"m\">[[5, &minus;2], [&minus;3, 1]]</span>, and dividing by <span class=\"m\">&minus;1</span> flips every sign: <span class=\"m\">[[&minus;5, 2], [3, &minus;1]]</span>."}
  ],
  tf: [
    {id:"s6-t1", q:"A matrix with two proportional rows can have an inverse.", a:false,
     why:"Proportional rows make the determinant zero, so the matrix is singular and no inverse exists."},
    {id:"s6-t2", q:"C = "+MX("1 2 3;2 4 6;1 0 1")+" has an inverse.", a:false,
     why:"Row 2 is exactly twice row 1, so <span class=\"m\">det(C) = 0</span> and C is singular."},
    {id:"s6-t3", q:"A "+M("3 &times; 3")+" matrix with two equal columns has determinant 0.", a:true,
     why:"Equal columns mean the columns are dependent; the determinant of a matrix with dependent columns (or rows) is zero."},
    {id:"s6-t4", q:"C = "+MX("1 2 3;2 4 6;0 1 1")+" is invertible.", a:false,
     why:"The first two rows are proportional (<span class=\"m\">R<sub>2</sub> = 2R<sub>1</sub></span>), so <span class=\"m\">det(C) = 0</span> and C is not invertible."}
  ],
  essay: [
    {id:"s6-e1", q:"Find B<sup>&minus;1</sup> by cofactors for B = "+MX("1 1 0;0 1 1;1 0 1")+".", steps:[
      "Expand along row 1: <span class=\"m\">1(1&minus;0) &minus; 1(0&minus;1) + 0 = 2</span>, so <span class=\"m\">det(B) = 2</span> and the inverse exists.",
      "The cofactors are <span class=\"m\">C<sub>11</sub>=1, C<sub>12</sub>=1, C<sub>13</sub>=&minus;1, C<sub>21</sub>=&minus;1, C<sub>22</sub>=1, C<sub>23</sub>=1, C<sub>31</sub>=1, C<sub>32</sub>=&minus;1, C<sub>33</sub>=1</span>.",
      "Cofactor matrix <span class=\"m\">C = [[1, 1, &minus;1], [&minus;1, 1, 1], [1, &minus;1, 1]]</span>; its transpose is the adjugate <span class=\"m\">[[1, &minus;1, 1], [1, 1, &minus;1], [&minus;1, 1, 1]]</span>.",
      "Divide by the determinant: multiply every entry by <span class=\"m\">1/2</span>.",
      "Check one entry: row 1 of B times column 1 of the adjugate is <span class=\"m\">1(1) + 1(1) + 0(&minus;1) = 2</span>, and <span class=\"m\">2/2 = 1</span>."],
     ans:"B<sup>&minus;1</sup> = "+FR(1,2)+" "+MX("1 -1 1;1 1 -1;-1 1 1")},
    {id:"s6-e2", q:"Find B<sup>&minus;1</sup> by cofactors for B = "+MX("2 1 0;1 1 1;0 2 1")+".", steps:[
      "Expand along row 1: <span class=\"m\">2(1&minus;2) &minus; 1(1&minus;0) + 0 = &minus;2 &minus; 1 = &minus;3</span>.",
      "Cofactors: <span class=\"m\">C<sub>11</sub>=&minus;1, C<sub>12</sub>=&minus;1, C<sub>13</sub>=2, C<sub>21</sub>=&minus;1, C<sub>22</sub>=2, C<sub>23</sub>=&minus;4, C<sub>31</sub>=1, C<sub>32</sub>=&minus;2, C<sub>33</sub>=1</span>.",
      "Adjugate = transpose of the cofactor matrix: <span class=\"m\">[[&minus;1, &minus;1, 1], [&minus;1, 2, &minus;2], [2, &minus;4, 1]]</span>.",
      "Divide by <span class=\"m\">&minus;3</span>, which flips every sign: <span class=\"m\">(1/3)[[1, 1, &minus;1], [1, &minus;2, 2], [&minus;2, 4, &minus;1]]</span>.",
      "Check: row 1 of B times column 1 of the adjugate is <span class=\"m\">&minus;2 &minus; 1 + 0 = &minus;3</span>, and <span class=\"m\">&minus;3/&minus;3 = 1</span>."],
     ans:"B<sup>&minus;1</sup> = "+FR(1,3)+" "+MX("1 1 -1;1 -2 2;-2 4 -1")}
  ]
});

window.LA_DOCS.push({
  id: "sheet-7", tab: "ورقة 7", title: "Sheet 7 · Vector Spaces", meta: "Linear Algebra · Dr. Manar · Sheet 7",
  mcq: [
    {id:"s7-m1", q:"a = (3, &minus;2), b = (&minus;1, 5). Find a + b.", o:["(2, 3)","(4, &minus;7)","(2, &minus;7)","(&minus;4, 7)"], a:0,
     why:"Add componentwise: <span class=\"m\">3 + (&minus;1) = 2</span> and <span class=\"m\">&minus;2 + 5 = 3</span>."},
    {id:"s7-m2", q:"Find &#8214;(2, &minus;3, 6)&#8214;.", o:["7","11","&radic;41","49"], a:0,
     why:"<span class=\"m\">&radic;(4 + 9 + 36) = &radic;49 = 7</span>."},
    {id:"s7-m3", q:"Find a unit vector in the direction of (3, 4).", o:["(3/5, 4/5)","(3, 4)","(4/5, 3/5)","(1/3, 1/4)"], a:0,
     why:"<span class=\"m\">&#8214;(3,4)&#8214; = 5</span>, so divide each component by 5: <span class=\"m\">(3/5, 4/5)</span>, which has length 1."},
    {id:"s7-m4", q:"p = (&minus;2, 1, 3), q = (4, 0, &minus;1). Find 2p + q.", o:["(0, 2, 5)","(0, 2, 7)","(&minus;8, 2, 7)","(6, &minus;1, &minus;4)"], a:0,
     why:"<span class=\"m\">2p = (&minus;4, 2, 6)</span>; adding q gives <span class=\"m\">(0, 2, 5)</span>."},
    {id:"s7-m5", q:"Find the distance between P = (1, 2, 3) and Q = (4, &minus;2, 5).", o:["&radic;29","&radic;13","29","&radic;17"], a:0,
     why:"<span class=\"m\">Q &minus; P = (3, &minus;4, 2)</span>, and the distance is its norm: <span class=\"m\">&radic;(9 + 16 + 4) = &radic;29</span>."},
    {id:"s7-m6", q:"Which of these is a subspace of &#8477;<sup>2</sup>?", o:["{(x, y) : y = 2x}","{(x, y) : x + y = 1}","{(x, y) : x &gt; 0}","{(x, y) : xy = 0}"], a:0,
     why:"<span class=\"m\">{(x, y) : y = 2x}</span> is the line through the origin: it contains 0 and is closed under addition and scaling. The others fail (they miss the origin, or are not closed under addition)."},
    {id:"s7-m7", q:"u = (2, 1, &minus;2). Find its norm and the unit vector in its direction.", o:[
       "3 and (2/3, 1/3, &minus;2/3)","&radic;5 and (2/&radic;5, 1/&radic;5, &minus;2/&radic;5)","9 and (2/9, 1/9, &minus;2/9)","3 and (2, 1, &minus;2)"], a:0,
     why:"<span class=\"m\">&#8214;u&#8214; = &radic;(4 + 1 + 4) = 3</span>, so the unit vector is <span class=\"m\">u/3 = (2/3, 1/3, &minus;2/3)</span>."},
    {id:"s7-m8", q:"Can four vectors in &#8477;<sup>3</sup> be linearly independent?", o:["No: more than three vectors in &#8477;<sup>3</sup> must be dependent","Yes, always","Only if one of them is zero","Yes, if they are orthogonal"], a:0,
     why:"In <span class=\"m\">&#8477;<sup>n</sup></span> any set of more than <span class=\"m\">n</span> vectors is dependent. Four vectors in <span class=\"m\">&#8477;<sup>3</sup></span> cannot all be independent."},
    {id:"s7-m9", q:"Why must five vectors in &#8477;<sup>4</sup> be dependent?", o:[
       "Because there are more vectors than the dimension of the space","Because one of them must be the zero vector","Because they cannot all be orthogonal","Because the determinant is undefined"], a:0,
     why:"<span class=\"m\">&#8477;<sup>4</sup></span> has dimension 4, so at most 4 vectors can be independent. Five vectors are more than the dimension, so a non-trivial combination gives zero."}
  ],
  tf: [
    {id:"s7-t1", q:"(1, &minus;2, 4) and (3, 0, &minus;1) are orthogonal.", a:false,
     why:"The dot product is <span class=\"m\">3 + 0 &minus; 4 = &minus;1</span>, not zero, so they are not orthogonal."},
    {id:"s7-t2", q:"(2, 1, &minus;1) and (1, 0, 2) are orthogonal.", a:true,
     why:"<span class=\"m\">2(1) + 1(0) + (&minus;1)(2) = 2 &minus; 2 = 0</span>, so yes."},
    {id:"s7-t3", q:M("W = {(x, y) : y = 3x}")+" is a subspace of &#8477;<sup>2</sup>.", a:true,
     why:"Every vector is <span class=\"m\">(x, 3x) = x(1, 3)</span>. The zero vector is there, and sums and scalar multiples of such vectors stay of that form, so W is a subspace."},
    {id:"s7-t4", q:M("S = {(x, y) : x &minus; y = 4}")+" is a subspace of &#8477;<sup>2</sup>.", a:false,
     why:"<span class=\"m\">(0, 0)</span> gives <span class=\"m\">0 &minus; 0 = 0 &ne; 4</span>, so S does not contain the zero vector and is not a subspace."},
    {id:"s7-t5", q:"u = (1, 2, 0) and v = (2, &minus;1, 3) are orthogonal.", a:true,
     why:"<span class=\"m\">&lang;u, v&rang; = 2 &minus; 2 + 0 = 0</span>, so they are orthogonal."},
    {id:"s7-t6", q:M("W = {(x, y, z) : x + y &minus; z = 0}")+" is a subspace of &#8477;<sup>3</sup>.", a:true,
     why:"It is a plane through the origin. The zero vector satisfies the equation, and if two vectors satisfy it then so does their sum and any scalar multiple."},
    {id:"s7-t7", q:M("T = {(x, y, z) : x + y &minus; z = 5}")+" is a subspace of &#8477;<sup>3</sup>.", a:false,
     why:"The zero vector gives <span class=\"m\">0 + 0 &minus; 0 = 0 &ne; 5</span>, so T is not a subspace: it is a plane that does not pass through the origin."},
    {id:"s7-t8", q:"(1, 3) and (2, 6) are linearly independent.", a:false,
     why:"<span class=\"m\">(2, 6) = 2(1, 3)</span>, so one is a multiple of the other: they are dependent."},
    {id:"s7-t9", q:"(1, 0, 0), (0, 1, 0) and (0, 0, 1) are linearly independent.", a:true,
     why:"<span class=\"m\">c<sub>1</sub>(1,0,0) + c<sub>2</sub>(0,1,0) + c<sub>3</sub>(0,0,1) = (c<sub>1</sub>, c<sub>2</sub>, c<sub>3</sub>) = (0,0,0)</span> forces every coefficient to be zero."},
    {id:"s7-t10", q:"(1, 1, 0), (0, 1, 1) and (1, 2, 1) are linearly independent.", a:false,
     why:"<span class=\"m\">(1, 1, 0) + (0, 1, 1) = (1, 2, 1)</span>, so the third vector is a combination of the other two: the set is dependent."}
  ],
  essay: [
    {id:"s7-e1", q:"Use row reduction to test whether (1, 2, 1), (2, 1, 0), (3, 3, 1) are independent.", steps:[
      "Put the vectors as the columns of a matrix: "+MX("1 2 3;2 1 3;1 0 1")+".",
      "<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub> = [0, &minus;3, &minus;3]</span> and <span class=\"m\">R<sub>3</sub> &minus; R<sub>1</sub> = [0, &minus;2, &minus;2]</span>.",
      "Row 3 is <span class=\"m\">(2/3)</span> of row 2, so it reduces to a zero row: only two pivots remain.",
      "Two pivots for three vectors means a free variable in <span class=\"m\">Ax = 0</span>, so there is a non-trivial solution. Indeed <span class=\"m\">(1, 2, 1) + (2, 1, 0) = (3, 3, 1)</span>."],
     ans:"Dependent: the third vector is the sum of the first two"},
    {id:"s7-e2", q:"Use row reduction to test whether (1, 0, 2), (0, 1, 1), (2, 1, 5) are independent.", steps:[
      "Matrix with the vectors as columns: "+MX("1 0 2;0 1 1;2 1 5")+".",
      "<span class=\"m\">R<sub>3</sub> &minus; 2R<sub>1</sub> = [0, 1, 1]</span>, then <span class=\"m\">R<sub>3</sub> &minus; R<sub>2</sub> = [0, 0, 0]</span>.",
      "One row became zero, so there are only two pivots for three vectors: dependent.",
      "The relation is <span class=\"m\">2(1, 0, 2) + (0, 1, 1) = (2, 1, 5)</span>."],
     ans:"Dependent: (2, 1, 5) = 2(1, 0, 2) + (0, 1, 1)"}
  ]
});

(function () {
  var d = window.LA_DOCS[6];
  d.mcq = d.mcq.concat([
    {id:"s7-m10", q:"Give a standard basis and the dimension of &#8477;<sup>2</sup>.", o:[
       "{(1, 0), (0, 1)}, dimension 2","{(1, 1)}, dimension 1","{(1, 0), (0, 1), (1, 1)}, dimension 3","{(2, 0), (0, 2)}, dimension 2"], a:0,
     why:"The standard basis is <span class=\"m\">{(1, 0), (0, 1)}</span>: independent, and every vector <span class=\"m\">(a, b) = a(1,0) + b(0,1)</span> is a combination of them, so the dimension is 2."},
    {id:"s7-m11", q:"Find a basis and the dimension of "+M("W = {(x, y, z) : x &minus; 2y + z = 0}")+".", o:[
       "{(1, 0, &minus;1), (0, 1, 2)}, dimension 2","{(1, &minus;2, 1)}, dimension 1","{(1, 0, 0), (0, 1, 0), (0, 0, 1)}, dimension 3","{(2, 1, 0), (1, 0, 1)}, dimension 2"], a:0,
     why:"From <span class=\"m\">z = &minus;x + 2y</span>, every vector is <span class=\"m\">x(1, 0, &minus;1) + y(0, 1, 2)</span>. Those two vectors are independent and span W, so W is a plane and <span class=\"m\">dim(W) = 2</span>."},
    {id:"s7-m12", q:"Do (1, 0), (0, 1), (1, 1) form a basis of &#8477;<sup>2</sup>?", o:["No: three vectors in &#8477;<sup>2</sup> are dependent","Yes: they span &#8477;<sup>2</sup>","Yes, and the dimension is 3","No: they do not span &#8477;<sup>2</sup>"], a:0,
     why:"They do span <span class=\"m\">&#8477;<sup>2</sup></span>, but <span class=\"m\">(1, 1) = (1, 0) + (0, 1)</span>, so the set is dependent. A basis of <span class=\"m\">&#8477;<sup>2</sup></span> has exactly 2 vectors."},
    {id:"s7-m13", q:"Find a basis for span{(1, 2, 0), (0, 1, 1), (1, 3, 1)}.", o:[
       "{(1, 2, 0), (0, 1, 1)}, dimension 2","All three vectors, dimension 3","{(1, 3, 1)}, dimension 1","{(1, 2, 0), (1, 3, 1)}, dimension 2"], a:0,
     why:"<span class=\"m\">(1, 3, 1) = (1, 2, 0) + (0, 1, 1)</span>, so it is redundant. The first two are not multiples of each other, so they form a basis and the span is 2-dimensional."},
    {id:"s7-m14", q:"Find a basis and dimension of "+M("W = {(x, y, z) : 2x &minus; y + z = 0}")+".", o:[
       "{(1, 2, 0), (0, 1, 1)}, dimension 2","{(2, &minus;1, 1)}, dimension 1","{(1, 0, 2), (0, 1, 1)}, dimension 2","{(1, 0, 0), (0, 1, 0)}, dimension 2"], a:0,
     why:"Solve for y: <span class=\"m\">y = 2x + z</span>, so <span class=\"m\">(x, y, z) = x(1, 2, 0) + z(0, 1, 1)</span>. The two vectors are independent, so they form a basis and <span class=\"m\">dim(W) = 2</span>."},
    {id:"s7-m15", q:"For B = {(1, 0), (1, 1)} and v = (4, 2), find [v]<sub>B</sub>.", o:["(2, 2)","(4, 2)","(2, 4)","(3, 1)"], a:0,
     why:"Solve <span class=\"m\">a(1,0) + b(1,1) = (4,2)</span>: the second component gives <span class=\"m\">b = 2</span>, and then <span class=\"m\">a + 2 = 4</span>, so <span class=\"m\">a = 2</span>."},
    {id:"s7-m16", q:"For B = {(1, 1), (1, &minus;1)}, find P<sub>B</sub> and P<sub>B</sub><sup>&minus;1</sup>.", o:[
       "P<sub>B</sub> = "+MX("1 1;1 -1")+", P<sub>B</sub><sup>&minus;1</sup> = "+MX("1/2 1/2;1/2 -1/2"),
       "P<sub>B</sub> = "+MX("1 1;1 -1")+", P<sub>B</sub><sup>&minus;1</sup> = "+MX("1 1;1 -1"),
       "P<sub>B</sub> = "+MX("1 -1;1 1")+", P<sub>B</sub><sup>&minus;1</sup> = "+MX("1/2 1/2;-1/2 1/2"),
       "P<sub>B</sub> = "+MX("1 1;-1 1")+", P<sub>B</sub><sup>&minus;1</sup> = "+MX("1/2 -1/2;1/2 1/2")], a:0,
     why:"The basis vectors are the columns: <span class=\"m\">P<sub>B</sub> = [[1, 1], [1, &minus;1]]</span>, with determinant <span class=\"m\">&minus;2</span>. The 2&times;2 formula gives <span class=\"m\">P<sub>B</sub><sup>&minus;1</sup> = (&minus;1/2)[[&minus;1, &minus;1], [&minus;1, 1]] = [[1/2, 1/2], [1/2, &minus;1/2]]</span>."},
    {id:"s7-m17", q:"If P<sub>B</sub> = "+MX("1 2;0 1")+" and [v]<sub>B</sub> = (3, 2), find v.", o:["(7, 2)","(3, 2)","(5, 3)","(6, 2)"], a:0,
     why:"<span class=\"m\">v = P<sub>B</sub>[v]<sub>B</sub> = (1(3) + 2(2), 0(3) + 1(2)) = (7, 2)</span>."},
    {id:"s7-m18", q:"For B = {(1, 0), (1, 2)} and v = (5, 4), find [v]<sub>B</sub>.", o:["(3, 2)","(5, 2)","(2, 3)","(4, 1)"], a:0,
     why:"<span class=\"m\">a(1,0) + b(1,2) = (5,4)</span> gives <span class=\"m\">2b = 4</span>, so <span class=\"m\">b = 2</span>, and then <span class=\"m\">a = 3</span>."},
    {id:"s7-m19", q:"Find rank of "+MX("1 2;2 4")+".", o:["1","2","0","4"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub></span> gives a zero row, leaving one pivot, so <span class=\"m\">rank = 1</span>. Row 2 is twice row 1."},
    {id:"s7-m20", q:"Find rank of "+MX("1 0 2;0 1 3;0 0 0")+".", o:["2","3","1","0"], a:0,
     why:"The matrix is already in echelon form with pivots in columns 1 and 2 and a zero row at the bottom, so the rank is 2."},
    {id:"s7-m21", q:"What is the largest possible rank of a "+M("4 &times; 3")+" matrix?", o:["3","4","7","12"], a:0,
     why:"<span class=\"m\">rank &le; min(m, n) = min(4, 3) = 3</span>: the rank cannot exceed the number of columns."},
    {id:"s7-m22", q:"Find the rank of "+MX("1 2 1;2 4 2;1 1 0")+" by row reduction.", o:["2","3","1","0"], a:0,
     why:"<span class=\"m\">R<sub>2</sub> &minus; 2R<sub>1</sub> = [0, 0, 0]</span> and <span class=\"m\">R<sub>3</sub> &minus; R<sub>1</sub> = [0, &minus;1, &minus;1]</span>, leaving pivots in columns 1 and 2: rank 2."},
    {id:"s7-m23", q:"Find the rank of "+MX("1 2 3 4;0 1 2 3;0 0 1 1")+".", o:["3","4","2","1"], a:0,
     why:"The matrix is already in echelon form with three non-zero rows, so the rank is 3. It is also the maximum, since the matrix has three rows."},
    {id:"s7-m24", q:"A matrix has 5 columns and rank 3. Find the dimension of the solution space of Ax = 0.", o:["2","3","5","0"], a:0,
     why:"<span class=\"m\">nullity = n &minus; rank = 5 &minus; 3 = 2</span>: there are two free variables."}
  ]);
  d.tf = d.tf.concat([
    {id:"s7-t11", q:"{(1, 1, 0), (0, 1, 1), (1, 2, 1)} is a basis of &#8477;<sup>3</sup>.", a:false,
     why:"The third vector is the sum of the first two, so the set is dependent and cannot be a basis: a basis of <span class=\"m\">&#8477;<sup>3</sup></span> needs three independent vectors."},
    {id:"s7-t12", q:"A "+M("3 &times; 3")+" matrix with rank 2 is invertible.", a:false,
     why:"A <span class=\"m\">3 &times; 3</span> matrix is invertible only when its rank is 3. Rank 2 means a zero row appears in echelon form, so the determinant is 0."}
  ]);
  d.essay = d.essay.concat([
    {id:"s7-e3", q:"Find a basis and the dimension of "+M("W = {(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub>) : x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> = 0}")+".", steps:[
      "Solve for the first variable: <span class=\"m\">x<sub>1</sub> = &minus;x<sub>2</sub> &minus; x<sub>3</sub> &minus; x<sub>4</sub></span>.",
      "So every vector in W is <span class=\"m\">x<sub>2</sub>(&minus;1, 1, 0, 0) + x<sub>3</sub>(&minus;1, 0, 1, 0) + x<sub>4</sub>(&minus;1, 0, 0, 1)</span>.",
      "Those three vectors are independent: look at columns 2, 3 and 4 and each has a single 1 in a different row.",
      "Three independent vectors that span W, so they form a basis and <span class=\"m\">dim(W) = 3</span>: one equation in four unknowns removes exactly one dimension."],
     ans:"Basis {(&minus;1, 1, 0, 0), (&minus;1, 0, 1, 0), (&minus;1, 0, 0, 1)}, dimension 3"},
    {id:"s7-e4", q:"For B = {(1, 1), (0, 1)} and C the standard basis, find P(C &larr; B) and convert [v]<sub>B</sub> = (2, 3).", steps:[
      "The basis matrix is <span class=\"m\">P<sub>B</sub> = [[1, 0], [1, 1]]</span>, and for the standard basis <span class=\"m\">P<sub>C</sub> = I</span>.",
      "So <span class=\"m\">P(C &larr; B) = P<sub>C</sub><sup>&minus;1</sup>P<sub>B</sub> = P<sub>B</sub> = [[1, 0], [1, 1]]</span>.",
      "Then <span class=\"m\">[v]<sub>C</sub> = P(C &larr; B)[v]<sub>B</sub> = [[1, 0], [1, 1]](2, 3) = (2, 5)</span>.",
      "Check directly: <span class=\"m\">2(1, 1) + 3(0, 1) = (2, 5)</span>."],
     ans:"P(C &larr; B) = "+MX("1 0;1 1")+", v = (2, 5)"},
    {id:"s7-e5", q:"Explain the difference between v and [v]<sub>B</sub>.", steps:[
      "<span class=\"m\">v</span> is the vector itself, an arrow in the space: for example <span class=\"m\">(5, 1)</span> in <span class=\"m\">&#8477;<sup>2</sup></span>. It does not depend on any basis.",
      "<span class=\"m\">[v]<sub>B</sub></span> is the list of coefficients needed to build <span class=\"m\">v</span> out of the basis vectors: for <span class=\"m\">B = {(1,1), (1,&minus;1)}</span> it is <span class=\"m\">(3, 2)</span>, because <span class=\"m\">3(1,1) + 2(1,&minus;1) = (5,1)</span>.",
      "Change the basis and the same vector gets a different coordinate column, while <span class=\"m\">v</span> is unchanged.",
      "The link between them is the basis matrix: <span class=\"m\">v = P<sub>B</sub>[v]<sub>B</sub></span> and <span class=\"m\">[v]<sub>B</sub> = P<sub>B</sub><sup>&minus;1</sup>v</span>."],
     ans:"v is the vector; [v]<sub>B</sub> is its coordinates relative to B. The basis matrix converts one into the other."}
  ]);
})();
