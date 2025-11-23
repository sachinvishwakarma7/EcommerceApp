import * as Notifications from "expo-notifications";

type PermissionType =
  | "camera"
  | "location"
  | "mediaLibrary"
  | "notifications"
  | "contacts";

export async function requestPermission(
  type: PermissionType
): Promise<boolean> {
  let status: boolean = false;
  switch (type) {
    case "notifications": {
      const { status: notifStatus } =
        await Notifications.requestPermissionsAsync();
      status = notifStatus === "granted";
      break;
    }
    case "camera": {
      const { status: notifStatus } =
        await Notifications.requestPermissionsAsync();
      status = notifStatus === "granted";
      break;
    }
    default:
      console.warn(`Permission type "${type}" not handled.`);
  }
  return status;
}
