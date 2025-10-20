import axios from 'axios'

class Api{
    async post_(params, endpoint){
        console.log("Params: ")
        console.log(params)
        console.log("POST URL: "+endpoint)

        const config = {
            method: 'post',
            url: endpoint,
            data: params,
            // headers: {}
        }
        
        const response = await axios(config)

        console.log("Response returned::")
        console.log(response)

        return response
    }

    async get_(endpoint){
        console.log("Params: ")
        console.log(params)
        console.log("POST URL: "+endpoint)

        const config = {
            method: 'get',
            url: endpoint,
            headers: {}
        }
        
        const response = await axios(config)

        console.log("Response returned::")
        console.log(response)

        return response
    }
}

export default Api