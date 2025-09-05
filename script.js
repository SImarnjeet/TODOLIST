
      function upperCase() {
        const x = document.getElementById("taskinput");
        x.value = x.value.toUpperCase();
      }

      document.getElementById("add-btn").addEventListener("click", function () {
        let inputtask = document.getElementById("taskinput");
        let inputvalue = inputtask.value.trim();

        if (inputvalue === "") {
          alert("Task cannot be empty");
          return;
        }

        let ul = document.getElementById("task");
        let li = document.createElement("li");
        li.innerHTML = ` 
      ${inputvalue} 
      <span>
        <button class="del-btn">Remove</button>
        <button class="edit-btn">Edit</button>
      </span>`;

        ul.appendChild(li);
        inputtask.value = "";

        // DELETE functionality
        let delBtn = li.querySelector(".del-btn");
        delBtn.addEventListener("click", function () {
          li.remove();
        });

        // EDIT functionality
        let editBtn = li.querySelector(".edit-btn");
        editBtn.addEventListener("click", function () {
          document.getElementById("add-btn").style.display = "none";
          document.getElementById("save-btn").style.display = "inline";
          document.getElementById("taskinput").value = inputvalue;

          // SAVE functionality
          document.getElementById("save-btn").onclick = function () {
            let newvalue = document.getElementById("taskinput").value.trim();
            if (newvalue === "") {
              alert("Task cannot be empty");
              return;
            }
            li.childNodes[0].nodeValue = ` ${newvalue} `;
            document.getElementById("taskinput").value = "";
            document.getElementById("add-btn").style.display = "inline";
            document.getElementById("save-btn").style.display = "none";
          };
        });
      });
