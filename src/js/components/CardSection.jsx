import React from "react";
import Cards from "./Cards";

const CardSection = () => {
    const cardsData = [
        {
            title: "Card title",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            buttonText: "Find Out More!",
            imageUrl: "https://via.placeholder.com/500x325"
        },
        {
            title: "Card title",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            buttonText: "Find Out More!",
            imageUrl: "https://via.placeholder.com/500x325"
        },
        {
            title: "Card title",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            buttonText: "Find Out More!",
            imageUrl: "https://via.placeholder.com/500x325"
        },
        {
            title: "Card title",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            buttonText: "Find Out More!",
            imageUrl: "https://via.placeholder.com/500x325"
        }
    ];

    return (
        <div className="container">
            <div className="row">
                {cardsData.map((card, index) => (
                    <Cards
                        key={index}
                        title={card.title}
                        text={card.text}
                        buttonText={card.buttonText}
                        imageUrl={card.imageUrl}
                    />
                ))}
            </div>
        </div>
    );
};

export default CardSection;
