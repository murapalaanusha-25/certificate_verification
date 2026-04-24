document.getElementById('verifyBtn').addEventListener('click', handleVerify);
document.getElementById('studentId').addEventListener('keydown', function(e){ if(e.key==='Enter') handleVerify(); });
document.getElementById('studentId').addEventListener('input', function(){ document.getElementById('result').style.display='none'; });

function handleVerify() {
  var input = document.getElementById('studentId');
  var val = input.value.trim();
  if (!val) {
    input.classList.add('shake');
    setTimeout(function(){ input.classList.remove('shake'); }, 500);
    input.focus();
    return;
  }
  var btn = document.getElementById('verifyBtn');
  btn.disabled = true;
  btn.textContent = 'Verifying...';
  setTimeout(function() {
    var found = null;
    var norm = val.toUpperCase().replace(/\s+/g, '');
    for (var i = 0; i < STUDENTS.length; i++) {
      if (STUDENTS[i].student_id.toUpperCase().replace(/\s+/g, '') === norm) {
        found = STUDENTS[i];
        break;
      }
    }
    showResult(found);
    btn.disabled = false;
    btn.textContent = 'Verify Certificate';
  }, 350);
}

function showResult(s) {
  var el = document.getElementById('result');
  el.style.display = 'block';
  if (s) {
    el.innerHTML =
      '<div class="result-card verified">' +
        '<div class="status-row">' +
          '<svg class="status-icon verified-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
          '<span class="status-label">VERIFIED CERTIFICATE</span>' +
        '</div>' +
        '<div class="details">' +
          mkrow('Student Name', s.name, '') +
          mkrow("Father's Name", s.father_name, '') +
          mkrow('Student ID', s.student_id, 'mono') +
          mkrow('College', s.college, '') +
          mkrow('Internship Domain', s.internship_domain, 'hi') +
          mkrow('Duration', s.start_date + '  \u2192  ' + s.end_date, '') +
        '</div>' +
        '<div class="vfoot">' +
          '<span>Issued by PixelWind Technologies</span>' +
          '<span>This certificate has been digitally verified.</span>' +
        '</div>' +
      '</div>';
  } else {
    el.innerHTML =
      '<div class="result-card invalid">' +
        '<div class="status-row">' +
          '<svg class="status-icon invalid-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
          '<span class="status-label">INVALID CERTIFICATE</span>' +
        '</div>' +
        '<p class="invalid-msg">No record found for the provided Student ID.<br>Please check the ID and try again, or contact the issuing authority.</p>' +
      '</div>';
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function mkrow(label, value, cls) {
  return '<div class="row"><span class="lbl">' + label + '</span><span class="val ' + cls + '">' + xss(value) + '</span></div>';
}

function xss(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}