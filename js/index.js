  $(document).ready(function(){

  
    // simpleletiables + functions (no objects)
   let gradeOptions = ['A1','B2','B3','C4','C5','C6','D7','E8','F9','Outstanding','Absent','Withheld','Cancelled','Pending'];

    // inputs
   let $examNumberInput = $('#examNumber');
   let $candidateNameInput = $('#candidateName');
   let $examinationInput  = $('#examination');
   let $centreInput       = $('#centre');
   let $cardUsedInput     = $('#cardUsed');
   let $cardTotalInput    = $('#cardTotal');
   let $subjectsContainer = $('#subjectsContainer');

    // outputs
   let $outExamNumber   = $('#out_examNumber');
   let $outCandidate    = $('#out_candidateName');
   let $outExam         = $('#out_examination');
   let $outCentre       = $('#out_centre');
   let $outCardUse      = $('#out_cardUse');
   let $outSubjectsWrap = $('#out_subjects');

    function createGradeSelect(selected){
     let $select = $('<select/>');
      $select.append($('<option/>',{value:'',text:'--'}));
      $.each(gradeOptions, function(i,g){
        $select.append($('<option/>',{value:g,text:g,selected:(g===selected)}));
      });
      return $select;
    }

    function addSubjectRow(subject, grade){
     let $row = $('<div class="srow"/>');
     let $subjInput = $('<input type="text" placeholder="e.g. Mathematics"/>').val(subject || '');
     let $gradeSelect = createGradeSelect(grade || '');
     let $removeBtn = $('<button type="button">Remove</button>');

      $row.append($subjInput, $gradeSelect, $removeBtn).appendTo($subjectsContainer);

      $subjInput.on('input', updatePreview);
      $gradeSelect.on('change', updatePreview);
      $removeBtn.on('click', function(){
        $row.remove();
        updatePreview();
      });
    }

    function updatePreview(){
      $outExamNumber.text($.trim($examNumberInput.val()) || '—');
      $outCandidate.text($.trim($candidateNameInput.val()) || '—');
      $outExam.text($.trim($examinationInput.val()) || '—');
      $outCentre.text($.trim($centreInput.val()) || '—');

     let used  = parseInt($cardUsedInput.val() || '0', 10);
     let total = parseInt($cardTotalInput.val() || '0', 10);
      $outCardUse.text((used && total) ? (used + ' of ' + total) : '—');

      $outSubjectsWrap.empty();
     let $rows = $subjectsContainer.find('.srow');

      if (!$rows.length){
        $('<div/>',{text:'No subjects added yet.'})
          .css({color:'#fff',padding:'10px'})
          .appendTo($outSubjectsWrap);
        return;
      }

      $rows.each(function(){
       let $r = $(this);
       let subjectText = $.trim($r.children().eq(0).val());
       let gradeText   = $.trim($r.children().eq(1).val());

       let $row = $('<div class="row"/>');
        $('<div class="subject"/>').text(subjectText || '—').appendTo($row);
        $('<div class="grade"/>').text(gradeText || '—').appendTo($row);
        $outSubjectsWrap.append($row);
      });

    }

    function loadSample(){
      $examNumberInput.val('4712345678');
      $candidateNameInput.val('ASARE MENSAH AMA');
      $examinationInput.val('WASSCE FOR SCHOOL CANDIDATES 2024');
      $centreInput.val('ACCRA HIGH SCHOOL');
      $cardUsedInput.val(1);
      $cardTotalInput.val(5);

      $subjectsContainer.empty();
      addSubjectRow('Commerce','B3');
      addSubjectRow('Book Keeping','B3');
      addSubjectRow('Economics','B3');
      addSubjectRow('Geography','Outstanding');
      addSubjectRow('Government','B3');
      addSubjectRow('Civic Education','C6');
      addSubjectRow('English Language','C6');
      addSubjectRow('General Mathematics','B2');
      addSubjectRow('Agricultural Science','B3');
    }

    // buttons
    $('#addSubjectBtn').on('click', function(){ addSubjectRow('',''); });
    $('#previewBtn').on('click', function() {
      updatePreview();
      $('#all-form').fadeOut();
      $('#all').fadeIn();
    });
    $('#printBtn').on('click', function(){ window.print(); });
    $('#resetBtn').on('click', function(){
      if (confirm('Clear the form?')){
        $('#resultForm')[0].reset();
        $subjectsContainer.empty();
        addSubjectRow('','');
        updatePreview();
      }
    });

    // New result: go back to form and clear for a fresh entry
    function newResult(){
      $('#all').fadeOut();
      $('#all-form').fadeIn();
      $('#resultForm')[0].reset();
      $subjectsContainer.empty();
      addSubjectRow('','');
      updatePreview();
      $examNumberInput.focus();
    }

    $('.newresult').on('click', function(){
      if (confirm('Start a new result? Current preview will be cleared.')){
        newResult();
      }
    });

    // live updates
    $examNumberInput.on('input', updatePreview);
    $candidateNameInput.on('input', updatePreview);
    $examinationInput.on('input', updatePreview);
    $centreInput.on('input', updatePreview);
    $cardUsedInput.on('input', updatePreview);
    $cardTotalInput.on('input', updatePreview);

    // init
    loadSample();
    updatePreview();
  });
