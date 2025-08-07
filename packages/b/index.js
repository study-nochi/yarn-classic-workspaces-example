const axios = require('axios')

module.exports = async function fetchData(url) {
  const response = await axios.get("https://api.github.com/users")
  return response.data
}
