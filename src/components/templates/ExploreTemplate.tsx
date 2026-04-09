import { ExploreMap } from "../organisms/ExploreMap";
import { mockLocations } from "../../features/explore/mock-data";

export function ExploreTemplate() {
  return <ExploreMap locations={mockLocations} />;
}
