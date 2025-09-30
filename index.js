// =============================================
// HOMEWORK 2 – Student Result Calculator
//
// Use only: variables, input/output, operators, if else, switch (optional), loops (for, while, do-while)
// =============================================

// TASK 1: Process Multiple Students
// ---------------------------------------------
// Step 1: Ask how many students will be entered
// Step 2: Use a FOR loop to repeat the process for each student
let studentnumber= prompt("pleas enter number of students :")
let i;
for(i=1;i<=studentnumber;i++){
   
let re;
// TASK 2: Collect Student Information
// ---------------------------------------------
// Step 1: Ask for student name
// Step 2: Ask for student class
// Step 3: Ask for marks in 5 subjects (use separate variables)

console.log(`student number ${i}`)
let sn = prompt("pleas enter student name :");
let sc =Number(prompt("pleas enter student class:"));
let sub1 = Number(prompt("pleas enter marks subjects1: "));
let sub2 = Number(prompt("pleas enter marks subjects2: "));
let sub3 =  Number(prompt("pleas enter marks subjects3: "));
let sub4 = Number(prompt("pleas enter marks subjects4: "));
let sub5 =  Number(prompt("pleas enter marks subjects5: "));

// TASK 3: Calculate Results
// ---------------------------------------------
// Step 1: Calculate total marks from 5 subjects
// Step 2: Calculate average (percentage)
// Step 3: Determine grade using if-else:
//         - A: 90 and above
//         - B: 80–89
//         - C: 70–79
//         - D: 60–69
//         - F: below 60
let total = sub1 + sub2 + sub3 + sub4 + sub5 ;
let average = (total / 500) *100 ;
let grade ;
if(average>=90){
    grade = "a";

}else if(average>=80){
    grade="b";
}
else if(average>=70){
    grade="c";

}
else if (average>=60){
    grade="d";
}
else {grade = "f";}
  


// TASK 4: Check Subject Performance
// ---------------------------------------------
// Step 1: Count how many subjects have marks >= 40
// Step 2: Calculate how many subjects failed
let subpass = 0;
let subfield =0;
if(sub1>=40){
    subpass+=1;
}
if(sub2>=40){
    subpass+=1;
}
if(sub3>=40){
    subpass+=1;
}
if(sub4>=40){
    subpass+=1;
}
if(sub5>=40){
    subpass+=1;
}
subfield = 5-subpass;


// TASK 5: Bonus Features
// ---------------------------------------------
// Step 1: If average >= 85, mark as scholarship eligible
// Step 2: Determine performance category using average:
//         - Excellent: >= 85
//         - Good: 70–84
//         - Average: 50–69
//         - Poor: below 50
let ss ;
 
if(average>=85){
    ss="eligible";

}else {
    ss="is not eligible";
}
let performancec;
if(average>=85){
    performancec = "excellent";
}
else if(average>=70){
    performancec = "good";
}
else if(average>=50){
    performancec="average";
}else{performancec="poor"};
// TASK 6: Retry Failed Subjects (Optional)
// ---------------------------------------------
// Step 1: If the student failed any subjects, ask if they want to retry
// Step 2: Use DO-WHILE loop to let them re-enter failed subject marks
// Step 3: Recalculate total, average, pass/fail count
/////في حالة الطالب رسب في احدى المواد
let ans;
if(subfield>0){
 ans=prompt(`the student ${i} is failed if you need to retry enter "yes" else enter "no"`) 
 let re;
 //يتم التنبيه أن الطالب رسب ويعطي حق الاختيار اذا اراد اعادة الادخال يدخل yes 
 switch(ans){
    case ans="yes":
        if(sub1<=40) sub1=Number(prompt("pleas enter marks subjects1: "));
        if(sub2<=40) sub2=Number(prompt("pleas enter marks subjects1: "));
       if(sub3<=40) sub3=Number(prompt("pleas enter marks subjects1: "));
       if(sub4<=40) sub4=Number(prompt("pleas enter marks subjects1: "));
       if(sub5<=40) sub5=Number(prompt("pleas enter marks subjects1: "));
    total = sub1 + sub2 + sub3 + sub4 + sub5 ; 
    average = (total / 500) *100 ;  
     subpass = 0;
 subfield =0;
if(sub1>=40){
    subpass+=1;
}
if(sub2>=40){
    subpass+=1;
}
if(sub3>=40){
    subpass+=1;
}
if(sub4>=40){
    subpass+=1;
}
if(sub5>=40){
    subpass+=1;
}
subfield = 5-subpass;
re = "re-entyry confirmed and entered";
if(average>=90){
    grade = "a";

}else if(average>=80){
    grade="b";
}
else if(average>=70){
    grade="c";

}
else if (average>=60){
    grade="d";
}
else {grade = "f";}


if(average>=85){
    ss="eligible";

}else {
    ss="is not eligible";
}

if(average>=85){
    performancec = "excellent";
}
else if(average>=70){
    performancec = "good";
}
else if(average>=50){
    performancec="average";
}else{performancec="poor"};
 
console.log(re);
break;
//في حالة لايريد اعادة الادخال يكتب no تتم طباعة النتيجة
case  ans="no":
  re = "re-entyry confirmed and is not entered"; 
console.log(re);
break;
 }

}

// TASK 7: Display Summary for Each Student
// ---------------------------------------------
// Step 1: Print name, class, total marks, average
// Step 2: Print grade, passed subjects, failed subjects
// Step 3: Print scholarship eligibility and performance category
console.log(`////////the summary for student numper ${i} ////////:` );
console.log(`student name :${sn}`);
console.log(`student student class :${sc}`);
console.log(`the total marks is : ${total}`);
console.log(`the averrage is : ${average}`);
console.log(`the grade is : ${grade}`);
console.log(`the number of passed subjects is : ${subpass}`);
console.log(`the number of failed subjects ${subfield}`);
console.log(`the student is : ${ss} for scholarship`);
console.log(`the performance category is : ${performancec}`);

}