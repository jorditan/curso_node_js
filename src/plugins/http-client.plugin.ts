import axios from 'axios';

export const httpCplientPlugin = {
  get: async(url: string) => {
    const {data} = await axios.get(url)
    return data
  },

  post: async(url:string, data:any) => {
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
}
}




