/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/select-authenticator/Page.tsx"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

 
import { useI18n } from "@/login/i18n";
import { useKcContext } from "@/login/KcContext";
 
import { assert } from "tsafe/assert";
import { Template } from "../../components/Template";
import { Button } from "@/components/ui/button";
 
 

 
export function Page() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "email-authenticator-setup-form.ftl");

    const { url, message, isAppInitiatedAction } = kcContext;

    const { msg } = useI18n();

    // const [selected, setSelected] = useState<string | null>(null);

 


  
  
    return (
        <Template displayInfo={false} headerNode={msg("email-authenticator-setup-title")}>
       
      
 
        <form
          id="kc-email-authenticator-setup-form"
          action={url.loginAction}
          method="post"
          className="space-y-6"
        >
          <input type="hidden" name="credentialId" value="" />

          {/* Description */}
          <p className="text-gray-600 text-sm text-center">
            {msg("email-authenticator-setup-description")}
          </p>

          {/* Error Message */}
          {message && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
              {message.summary}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3">

            <Button
                                   
                                    className="flex-1"
                                    tabIndex={7}
                                    name="login"
                                    id="kc-login"
                                    type="submit"
                                    // value={msg("email-authenticator-setup-button")}
                                >
                                    {msg("email-authenticator-setup-button")}
                                </Button>

            {/* <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition"
            >
              {msg("email-authenticator-setup-button")}
            </button> */}

            {isAppInitiatedAction && (
              <Button
                type="submit"
                name="cancel-aia"
                value="true"
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2.5 rounded-lg transition"
              >
                {msg("doCancel")}
              </Button>
            )}
          </div>
        </form>
    
    
      
        </Template>
    );
}
