import { Heading } from "../components/ui/Heading";
import { Text } from "../components/ui/Text";

export function Home() {
  return (
    <div>
      <Heading level={1}>StudyPact</Heading>
      <Text variant="secondary" className="mt-2">
        Welcome. This is the home page - more to come in later milestones.
      </Text>
    </div>
  );
}
