//      ---- Question CallBack hell -----

// Exercise - 1
function afterDelay(time, cb){
    setTimeout( function(){
        cb()
    },time);
}

afterDelay(5000, function(){console.log("Callback executed!!!")});

// Exercise - 2
// function getUser(username, cb){
//     console.log("Fetching User...");
    
//     setTimeout(function(){
//         cb(12345 , username);
//     } ,1000);
// }

// function getUserPosts(id, cb){
//     console.log("Fetching UserPosts....");
    
//     setTimeout(function(){
//         let post = ["asfefeg23fswbnofi", "qoiuefbu2090", "aodbiu209839ajbkf", "ajsfbhbwi2i37b"]

//         cb(post);
//     },1000)
// }

// getUser("Yash", function(userid, username){
//     getUserPosts(userid, function(posts){
//         console.log("Username:",username);
//         console.log("Posts:",posts);
//     });
// })

// Exercise - 3
function loginUser(cb){
    console.log("Login User...");
    
    setTimeout(()=>{
        cb();
    } , 1000);
}

function fetchPermissions(cb){
    console.log("Fetching Permissions....");
    
    setTimeout(()=>{
        cb();
    } , 1000);
}

function loadDashboard(){
    console.log("Loading Dashboard...");
    
    setTimeout(()=>{
        console.log("Loaded Dashboard!!");
    } , 1000);
}

loginUser(function(){
    fetchPermissions(function(){
        loadDashboard();
    })
})