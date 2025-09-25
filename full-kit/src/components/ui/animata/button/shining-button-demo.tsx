import ShiningButton from "./shining-button";

const ShiningButtonDemo = () => {
    return (
        <div>
            <ShiningButton
            iconFamily="si"
            variant="default"
            icon="SiLightning"
            size="32"
            fill="#CCCCCC"
            strokeWidth="1"
            stroke="#F43F5E"
            className="w-24 h-24 bg-black/40 backdrop-blur-md border-2 border-black rounded-lg hover:stroke-yellow-400 group-hover:translate-x-0 group-hover:scale-125 hover-border-black hover:outline-black"
            />
        </div>
    );
};

export default ShiningButtonDemo;
