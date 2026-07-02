window.onload = function () {
  var form = document.querySelector("form");
  var table = document.querySelector("table");

  form.onsubmit = function (event) {
    event.preventDefault();

    var inputs = form.querySelectorAll("input");
    var row = table.insertRow();
    for (var i = 0; i < inputs.length; i++) {
      var cell = row.insertCell();
      cell.innerHTML = inputs[i].value;
    }

    // inputs order: 0:id, 1:name, 2:department, 3:working_days, 4:present_days, 5:leave_days
    var workingDays = Number(inputs[3].value);
    var presentDays = Number(inputs[4].value);
    var percentage = 0;
    if (workingDays > 0) {
      percentage = (presentDays / workingDays) * 100;
    }

    var percentageCell = row.insertCell();
    percentageCell.innerHTML = percentage.toFixed(2) + "%";

    form.reset();
  };
};
