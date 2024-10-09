import {
  Attachment,
  AttachmentData,
  Body,
  Chat,
  Contact,
  DidCommMessage,
  DidData,
  Group,
  Message,
  Profile,
  RepliedToMessage,
  Reaction,
} from '~constants/schemas';

export const getRealmConfig = (encryptionKey: Uint8Array) => {
  return {
    schema: [
      Attachment,
      AttachmentData,
      Body,
      Chat,
      Contact,
      DidCommMessage,
      DidData,
      Group,
      Message,
      Profile,
      RepliedToMessage,
      Reaction,
    ],
    encryptionKey,
  };
};
