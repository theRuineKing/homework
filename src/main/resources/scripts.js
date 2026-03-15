function userList() {
   $.ajax({
      url: 'http://localhost:8080/api/users',
      type: 'GET',
      dataType: 'json',
      success: function (users) {
         userListSuccess(users);
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function userListSuccess(users) {
    $("#userTable tbody").empty();
    $.each(users, function (index, user) {
        userAddRow(user);
    });
}

function userAddRow(user) {
   if ($("#userTable tbody").length == 0) {
      $("#userTable").append("<tbody></tbody>");
   }
   $("#userTable tbody").append(

      userBuildTableRow(user));
}

function userBuildTableRow(user) {
    return "<tr data-id='" + user.id + "'>" +
        "<td class='firstname-cell'>" + user.firstname + "</td>" +
        "<td class='lastname-cell'>" + user.lastname + "</td>" +
        "<td>" +
        "<button class='btn btn-sm btn-danger' onclick='deleteUser(" + user.id + ")'>DELETE</button> " +
        "<button class='btn btn-sm btn-warning' onclick='updateUserClick(" + user.id + ")'>UPDATE</button>" +
        "</td>" +
        "</tr>";
}

function handleException(request, message, error) {
   let msg = "";
   msg += "Code: " + request.status + "\n";
   msg += "Text: " + request.statusText + "\n";
   if (request.responseJSON != null) {
      msg += "Message" + request.responseJSON.Message + "\n";
   }
   alert(msg);
}

function formClear() {
   $("#firstname").val("");
   $("#lastname").val("");
}

function updateClick() {
   const User = {};
   User.firstname = $("#firstname").val();
   User.lastname = $("#lastname").val();
   userAdd(User);
}

function updateUserClick(id) {
   const User = {};
   User.firstname = $("#firstname").val();
   User.lastname = $("#lastname").val();
   updateUser(User, id);
}

function userAdd(user) {
   $.ajax({
      url: "http://localhost:8080/api/users",
      type: 'POST',
      contentType: "application/json;charset=utf-8",
      data: JSON.stringify(user),
      success: function (user) {
         userAddSuccess(user);
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function deleteAllClick() {
   $.ajax({
      url: 'http://localhost:8080/api/users',
      type: 'DELETE',
      success: function () {
         userDeleteSuccess();
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function userDeleteSuccess() {
   $("#userTable tbody").remove();
}

function userAddSuccess(user) {
   userAddRow(user);
   formClear();
}

function changeLastnames() {
    $.ajax({
        url: 'http://localhost:8080/api/users/changeLastnames',
        type: 'POST',
        success: function () {
            userList();
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}

function deleteUser(id) {
    $.ajax({
        url: 'http://localhost:8080/api/users/' + id,
        type: 'DELETE',
        success: function () {
            $("tr[data-id='" + id + "']").remove();
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}