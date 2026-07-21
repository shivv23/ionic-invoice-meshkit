declare module "@meshkit/ionic" {
  export interface MeshkitRecord<T> {
    cid: string;
    data: T;
  }

  export class Meshkit {
    static init(options: {
      provider: string;
      providerToken: string;
    }): Promise<Meshkit>;

    testConnection(): Promise<boolean>;
    store<T>(data: T): Promise<MeshkitRecord<T>>;
    retrieve<T>(cid: string): Promise<T>;
    upload(file: Blob): Promise<MeshkitRecord<Blob>>;
    download(cid: string): Promise<Blob>;
    send(recipientId: string, payload: Record<string, unknown>): Promise<MeshkitRecord<Record<string, unknown>>>;
    receive(cid: string): Promise<Record<string, unknown>>;
    revoke(cid: string): Promise<boolean>;
  }
}
