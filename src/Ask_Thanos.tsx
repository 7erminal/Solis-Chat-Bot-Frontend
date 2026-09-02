// import { Icon } from "@iconify/react/dist/iconify.js";
import React, { useEffect, useRef } from "react";
import { InputGroup, Form, Button, Row, Col, Container } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// @ts-expect-error this is to ignore js api file
import Api from "./apis/apis";
// @ts-expect-error this is to ignore js api file
import { ROUTES } from "./apis/endpoints";
import TypewriterEffect from "./widgets/TypewriterEffect";
import Loader from "./widgets/Loader";
// import { m } from "framer-motion";

type Message = {
    role: string;
    content: string;
}

const AskThanos: React.FC = () => {
    const listRef = useRef<HTMLDivElement | null>(null);
    
    const [chatInput, setChatInput] = React.useState("");
    const [chatHistory, setChatHistory] = React.useState<Array<{user: string, bot: string}>>([]);
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<string>("");
    const [isError, setIsError] = React.useState<boolean>(false);
    // const navigate = useNavigate()

    // const handleChatInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    //     if (e.key === "Enter") {
    //         setChatHistory([...chatHistory, { user: chatInput, bot: "" }]);
    //         setChatInput("");
    //         // Call the API to get the bot response
    //         setIsLoading(true);
    //         // Simulate API call
    //         setTimeout(() => {
    //             setChatHistory((prev) => {
    //                 const newHistory = [...prev];
    //                 newHistory[newHistory.length - 1].bot = "This is a simulated bot response.";
    //                 return newHistory;
    //             });
    //             setIsLoading(false);
    //         }, 1000);
    //     }
    // };
    const handleChatSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (chatInput.trim() === "") {
            setError("Please enter a message.");
            setIsError(true);
            return;
        }
        setChatHistory([...chatHistory, { user: chatInput, bot: "" }]);
        setChatInput("");
        // Formulate messages from chat history
        const currentMessages: Array<Message> = [];
        chatHistory.forEach((chat) => {
            currentMessages.push({ role: "user", content: chat.user });
            if (chat.bot) {
                currentMessages.push({ role: "assistant", content: chat.bot });
            }
        });
        currentMessages.push({ role: "user", content: chatInput });
        console.log("Current messages are ...")
        console.log(currentMessages)
        // Call the API to get the bot response
        setIsLoading(true);
        // Simulate API call
        // setTimeout(() => {
        //     setChatHistory((prev) => {
        //         const newHistory = [...prev];
        //         newHistory[newHistory.length - 1].bot = "This is a simulated bot response.";
        //         return newHistory;
        //     });
        //     setIsLoading(false);
        // }, 1000);

        sendReq(currentMessages)
    };

    const sendReq = async (currentMessages: Array<Message>)=>{
        const params = {
            user_id: 1,
            message: currentMessages,
            session_id: "ZTE992300RRP",
          }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await new Api().post_(params, ROUTES.chatUrl).then((response: any)=>{
            setIsLoading(false)
            console.log(response)
            if(response.status==200){
              console.log("Status for  chat is 200")
              if(response.data.StatusDesc == "Success"){
                setChatHistory((prev) => {
                    const newHistory = [...prev];
                    newHistory[newHistory.length - 1].bot = response.data.Result.ai_response.message.content;
                    return newHistory;
                });
              }
            }
    
    
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          }).catch((error: any) => {
            setIsLoading(false)
            console.log("Error returned is .... ")
            console.log(error)
          })
    }
    // const handleChatError = (error: string) => {
    //     setError(error);
    //     setIsError(true);
    //     setTimeout(() => {
    //         setIsError(false);
    //         setError("");
    //     }, 3000);
    // };

    useEffect(() => {
        //3️⃣ bring the last item into view        
        listRef.current?.lastElementChild?.scrollIntoView({ behavior: "smooth" });
        // listRef.current?.scrollTop = listRef.current?.scrollHeight;
        // scrollToBottom();
    }, [chatHistory]);

    // useEffect(()=>{
    //     let currentMessages: Array<Message> = [];
    //     currentMessages.push({ role: "user", content: "Hello" });
    //     setChatHistory([...chatHistory, { user: chatInput, bot: "" }]);
    //     sendReq(currentMessages)
    // },[])

    // const scrollToBottom = () => {
    //     if (listRef.current) {
    //         listRef.current.scrollTop = listRef.current.scrollHeight;
    //     }
    // };
    
    return (
        <section className="chat-section">
            <div className="container" style={{height: '100%', overflowY: 'scroll'}}>
                <div className="top-div my-4">
                    {/* <Icon icon="material-symbols:arrow-back-rounded" onClick={()=>{navigate("/settings/support")}} className="back-arrow" width="44" height="44" /> */}
                    ECOBANK SUPPORT CHAT BOT
                </div>
                <Row>
                <Col md={12} sm={12} xs={12}>
                    <div className="chat-div">
                        <div className="chat-header"></div>
                        <div className="chat-history" ref={listRef}>
                            {chatHistory.map((chat, index) => (
                                <div key={index} className="chat-message">
                                    <div className="user-message">{chat.user}</div>
                                    {isLoading && index === chatHistory.length - 1 ? (
                                        <div className="bot-message loading"><Loader /></div>
                                    ) : (
                                        <div className="bot-message"><TypewriterEffect text={chat.bot} /></div>
                                        // <div className="bot-message">{chat.bot}</div>
                                    )}
                                </div>
                            ))}
                            {isError && <div className="error-message">{error}</div>}
                        </div>
                    </div>
                </Col>
                </Row>
            </div>
            <Container className="mt-4 mb-3">
                <Row>
                    <Col md={12} sm={12} xs={12}>
                        <div className="chat-box">
                            <Container>
                                <Row>
                                    <Col md={12} sm={12} xs={12}>
                                        <Form onSubmit={handleChatSubmit} style={{width: '100%', position: 'relative'}}>
                                            <InputGroup className="mb-2 chat-input" style={{width: '100%', position: 'relative'}}>
                                                {/* <InputGroup.Text id="basic-addon2" className="submit-chat">Submit</InputGroup.Text> */}
                                                <Form.Control id="inlineFormInputGroup" aria-describedby="basic-addon2" placeholder="Chat" value={chatInput} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setChatInput(e.target.value)} />
                                            </InputGroup>
                                            <Button variant="primary" type="submit" className="submit-chat" >Submit</Button>
                                            {/* <InputGroup className="mb-3">
                                                <Form.Control
                                                placeholder="Recipient's username"
                                                aria-label="Recipient's username"
                                                aria-describedby="basic-addon2"
                                                />
                                                <InputGroup.Text id="basic-addon2">@example.com</InputGroup.Text>
                                            </InputGroup> */}
                                        </Form>
                                    </Col>
                                </Row>
                            </Container>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
export default AskThanos;
