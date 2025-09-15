document.addEventListener("DOMContentLoaded",function(){

    const userinputcontainer = document.getElementById('user-input-container');
    const userinput = document.getElementById('user-input');
    const statscontainer = document.getElementById('statscontainer');
    const easyprogress = document.querySelector('.easyprogress');
    const mediumprogress = document.querySelector('.mediumprogress');
    const hardprogress = document.querySelector('.hardprogress');
    const easylabel = document.querySelector('.easylabel');
    const mediumlabel = document.querySelector('.mediumlabel');
    const hardlabel = document.querySelector('.hardlabel');
    const statscard = document.querySelector('stats-card');
    const searchbtn = document.getElementById('searchbutton');


    function validateUsername(username){
        if(username.trim() == ""){
            console.log('The Username can not be empty');
            return false;
        }

        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching = regex.test(username);
        if (!isMatching){
            console.log('Invalid Username');
        }
        return isMatching;
    }

    async function fetchUserDetails(username){
        const url = `https://leetcode.com/graphql/`;

      try{
            searchbtn.textContent = "Searching...";
            searchbtn.disabled = true;
            //statsContainer.classList.add("hidden");

            // const response = await fetch(url);
            const proxyUrl = 'https://cors-anywhere.herokuapp.com/' 
            const targetUrl = 'https://leetcode.com/graphql/';
            
            const myHeaders = new Headers();
            myHeaders.append("content-type", "application/json");

            const graphql = JSON.stringify({
                query: "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
                variables: { "username": `${username}` }
            })
            const requestOptions = {
                method: "POST",
                headers: myHeaders,
                body: graphql,
            };

            const response = await fetch(proxyUrl+targetUrl, requestOptions);
            if(!response.ok) {
                throw new Error("Unable to fetch the User details");
            }
            const parsedData = await response.json();
            console.log("Logging data: ", parsedData) ;

            displayUserData(parsedData);
        }
        catch(error) {
            statscontainer.innerHTML = `<p>${error.message}</p>`
        }
        finally {
            searchbtn.textContent = "Search";
            searchbtn.disabled = false;
        }

    }


    function Update_Progress(total,solved,label,progress){

    const progressper = (solved / total) * 100;
    progress.style.setProperty('--progress-degree', `${progressper}%`);
    label.textContent = `${solved}/${total}`;

    }

    function displayUserData(parsedData){
        const totalques = parsedData.data.allQuestionsCount[0].count;
        const totaleasyques = parsedData.data.allQuestionsCount[1].count;
        const totalmediumques = parsedData.data.allQuestionsCount[2].count;
        const totalhardques = parsedData.data.allQuestionsCount[3].count;
        const solvedtotalques = parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
        const solvedeasytotalques = parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
        const solvedmediumtotalques = parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
        const solvedhardtotalques = parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

        Update_Progress(totalques,solvedtotalques,easylabel,easyprogress);
        Update_Progress(totalques,solvedtotalques,mediumlabel,mediumprogress);
        Update_Progress(totalques,solvedtotalques,hardlabel,hardprogress);


    }

    searchbtn.addEventListener('click',function(){
         const username = userinput.value;
        console.log("logggin username: ", username);
        if(validateUsername(username)) {
            fetchUserDetails(username);
        }
    })


})