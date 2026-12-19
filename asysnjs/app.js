import axios from 'axios';

// promises with call back 
// axios.get("https://dummyjson.com/users/1")
//   .then((res) => res.data)
//   .then(data => console.log(data))
// 

// promises without call back 
try {
  const response = await axios.get("https://dummyjson.com/users/1");
  const data = response.data;
  console.log(data)
}
catch (err) {
  console.log(err.message)
}
finally {
  console.log("request completed")
}