import helmet from "helmet";

export default function security(app) {
  app.use(helmet());
}
