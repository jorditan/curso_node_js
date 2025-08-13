const axios = require('axios');

const httpCplientPlugin = {
  get: async(url) => {
    const {data} = await axios.get(url)
    return data
  },

  

  post: async(url, data) => {
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
}
}

module.exports = {httpCplientPlugin,};



