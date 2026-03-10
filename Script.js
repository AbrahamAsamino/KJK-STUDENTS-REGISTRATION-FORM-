let students = JSON.parse(localStorage.getItem('kjk_students')) || [];
let isLoginMode = true;

function toggleAuthMode(){
isLoginMode=!isLoginMode;
document.getElementById('auth-title').innerText=isLoginMode?'Login':'Create Account';
document.getElementById('toggle-link').innerText=isLoginMode?'Create an Account':'Back to Login';
}

function handleAuth(){

const user=document.getElementById('username').value;
const pass=document.getElementById('password').value;

if(!user||!pass)return alert("Please fill fields");

if(isLoginMode){

const stored=JSON.parse(localStorage.getItem('kjk_user'));

if(stored&&stored.user===user&&stored.pass===pass){

document.getElementById('auth-section').classList.add('hidden');
document.getElementById('main-dashboard').classList.remove('hidden');

renderTable();

}else{

alert("Invalid Credentials");

}

}else{

localStorage.setItem('kjk_user',JSON.stringify({user,pass}));
alert("Account Created! Please login.");
toggleAuthMode();

}

}

document.getElementById('student-form').onsubmit=function(e){

e.preventDefault();

const idVal=document.getElementById('studentID').value;

if(!idVal.startsWith("KJK01")){
alert("Student ID must start with KJK01");
return;
}

const student={

regDate:document.getElementById('regDate').value,
id:idVal,
name:document.getElementById('fullName').value,
sex:document.getElementById('sex').value,
age:document.getElementById('age').value,
average:document.getElementById('average').value,
phone:document.getElementById('phone').value,
pName:document.getElementById('parentName').value,
pPhone:document.getElementById('parentPhone').value,
year:document.getElementById('yearAttended').value,
grade:document.getElementById('gradeStream').value

};

students.push(student);

saveAndRefresh();

this.reset();

};

function saveAndRefresh(){

localStorage.setItem('kjk_students',JSON.stringify(students));
renderTable();

}

function renderTable(){

const tbody=document.getElementById('student-tbody');
tbody.innerHTML='';

let m=0;
let f=0;

students.forEach((s,index)=>{

const row=`
<tr>
<td>${s.id}</td>
<td>${s.name}</td>
<td>${s.sex}</td>
<td>${s.grade}</td>
<td class="actions">
<button class="btn-edit" onclick="editStudent(${index})">Edit</button>
<button class="btn-del" onclick="deleteStudent(${index})">Del</button>
</td>
</tr>
`;

tbody.innerHTML+=row;

if(s.sex==="Male"){m++}else{f++}

});

document.getElementById('total-count').innerText=students.length;
document.getElementById('male-count').innerText=m;
document.getElementById('female-count').innerText=f;

}

function deleteStudent(index){

if(confirm("Delete this student?")){

students.splice(index,1);
saveAndRefresh();

}

}

function exportToExcel(){

const ws=XLSX.utils.json_to_sheet(students);
const wb=XLSX.utils.book_new();

XLSX.utils.book_append_sheet(wb,ws,"Students");

XLSX.writeFile(wb,"KJK_Student_Data.xlsx");

}

function importExcel(event){

const file=event.target.files[0];

const reader=new FileReader();

reader.onload=(e)=>{

const data=new Uint8Array(e.target.result);

const workbook=XLSX.read(data,{type:'array'});

const firstSheet=workbook.Sheets[workbook.SheetNames[0]];

const jsonData=XLSX.utils.sheet_to_json(firstSheet);

students=jsonData;

saveAndRefresh();

alert("Data Imported Successfully!");

};

reader.readAsArrayBuffer(file);

}