import { StarIcon } from "lucide-react";
import {Button} from "../ui/button";

function StarRatingComponent({ rating, handleRatingChange, size = "default" }) {
    const isSmall = size === "sm";
    return (
        <div className="inline-flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Button
                    key={star}
                    type="button"
                    className={`rounded-full transition-colors ${
                        isSmall ? "h-7 w-7 p-1" : "h-8 w-8 sm:h-9 sm:w-9 p-1.5"
                    } ${
                        star <= rating
                            ? "text-yellow-500 hover:bg-black"
                            : "text-black hover:bg-primary hover:text-primary-foreground"
                    } ${!handleRatingChange ? "pointer-events-none border-none shadow-none bg-transparent" : ""}`}
                    variant="outline"
                    size="icon"
                    onClick={handleRatingChange ? () => handleRatingChange(star) : undefined}
                >
                    <StarIcon
                        className={`${isSmall ? "w-4 h-4" : "w-4 h-4 sm:w-5 sm:h-5"} ${
                            star <= rating ? "fill-yellow-500 text-yellow-500" : "fill-muted text-muted-foreground"
                        }`}
                    />
                </Button>
            ))}
        </div>
    );
}

export default StarRatingComponent;