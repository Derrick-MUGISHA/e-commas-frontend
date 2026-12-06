
import { Link } from "react-router-dom";
import { CircleHelp, Mail, Send } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { TextAreaField, TextField } from "../../components/ui/FormField";
import { useMe } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { contactEmail } from "../../data/pages";

// The API has no contact endpoint, so the form opens the visitor's email app with the message filled in.
export default function ContactPage() {

    const { data: user } = useMe();
    const { values, handleChange } = useForm({ subject: "", message: "" });

    function handleSubmit(event) {
        event.preventDefault();

        const body = user ? `${values.message}\n\nAccount: ${user.email}` : values.message;
        window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    }

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Contact us"
                    description="Questions about an order, a shop or your account? Write to us."
                />

                <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
                    <Card title="Send a message" description="This opens your email app with your message ready to send.">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <TextField
                                label="Subject"
                                name="subject"
                                required
                                placeholder="Order #1A2B3C4D hasn't arrived"
                                value={values.subject}
                                onChange={handleChange}
                            />

                            <TextAreaField
                                label="Message"
                                name="message"
                                required
                                rows={6}
                                value={values.message}
                                onChange={handleChange}
                            />

                            <Button type="submit" icon={Send}>Write email</Button>
                        </form>
                    </Card>

                    <div className="space-y-4">
                        <Card title="Email">
                            <a
                                href={`mailto:${contactEmail}`}
                                className="flex items-center gap-2 break-all text-sm font-semibold text-emerald-700 hover:underline"
                            >
                                <Mail size={17} className="shrink-0" aria-hidden="true" />
                                {contactEmail}
                            </a>
                        </Card>

                        <Card title="Quick answers">
                            <p className="text-sm text-slate-600">
                                Most questions about payment, cancelling and selling are answered in the{" "}
                                <Link to="/faq" className="font-semibold text-emerald-700 hover:underline">FAQ</Link>.
                            </p>
                            <Button to="/faq" variant="secondary" size="sm" icon={CircleHelp} className="mt-4">
                                Read the FAQ
                            </Button>
                        </Card>
                    </div>
                </div>
            </Container>
        </UserLayout>
    );
}
