import { Form } from "react-router";

export default function LanguageSwitcher() {
    return (
        <Form>
            <div className="flex gap-2">
                <button type="submit" name="lng" value="vi">
                    Tiếng Việt
                </button>
                <button type="submit" name="lng" value="en">
                    English
                </button>
            </div>
        </Form>
    );
}
