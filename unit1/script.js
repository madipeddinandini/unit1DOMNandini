document.getElementById('mainHeading').innerText = 'Welcome to DOM!';
  document.getElementById('para').style.color = 'green';

document.getElementById('info').innerHTML = '<strong>This is bold text now!</strong>';

const notes = document.querySelectorAll('.note');
  notes.forEach(note => note.style.fontStyle = 'italic');

const newPara = document.createElement('p');
  newPara.innerText = 'This paragraph was added using JavaScript!';
  document.getElementById('container').appendChild(newPara);

document.getElementById('myImage').src = 'image2.jpg';


const heading = document.getElementById('main-heading');
  console.log(heading.innerText);
  heading.innerHTML = 'Welcome <span>Student</span>';

  const para = document.getElementsByClassName('description')[0];
  para.textContent = 'DOM is powerful';
  para.style.color = 'blue';

  const buttons = document.querySelectorAll('button');
  buttons[1].innerText = 'Clicked!';

  const span = document.querySelector('div span');
  console.log(span.innerText);
  console.log(span.textContent);


  const table = document.createElement('table');
  let count = 1;
  for (let i = 0; i < 5; i++) {
    const row = document.createElement('tr');
    for (let j = 0; j < 5; j++) {
      const cell = document.createElement('td');
      cell.innerText = count++;
      row.appendChild(cell);
    }
    table.appendChild(row);
  }
  document.body.appendChild(table);

