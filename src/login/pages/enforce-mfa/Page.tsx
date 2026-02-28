/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/select-authenticator/Page.tsx"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { Button } from "@/components/ui/button";
import { useI18n } from "@/login/i18n";
import { useKcContext } from "@/login/KcContext";
import { ChevronRight, Fingerprint, Globe, KeyRound, Shield } from "lucide-react";
import { FaKey } from "react-icons/fa";
import { assert } from "tsafe/assert";
import { Template } from "../../components/Template";
import { useCallback } from "react";
 

 
export function Page() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "enforce-mfa.ftl");

    const { url, mfa, isSetupOptional } = kcContext;

    const { msg } = useI18n();

    // const [selected, setSelected] = useState<string | null>(null);

    const submitMfa = useCallback(
    (providerId: string) => {
      const form = document.getElementById("kc-select-mfa-form") as HTMLFormElement;
      const input = document.getElementById("mfa-method-hidden-input") as HTMLInputElement;

      input.value = providerId;
      form.submit();
    },
    []
  );


  const getAuthenticatorIcon = (
    providerId: string
) => {
    const displayName = providerId.toLowerCase();


    if (
        displayName.includes("webauthn") ||
        displayName.includes("passwordless") ||
        displayName.includes("passkey")
    ) {
        return <Fingerprint className="w-5 h-5" />;
    }

    if (
        displayName.includes("otp") ||
        displayName.includes("totp") ||
        displayName.includes("authenticator")
    ) {
        return <Shield className="w-5 h-5" />;
    }

    if (
        displayName.includes("identity-provider") ||
        displayName.includes("idp") ||
        displayName.includes("sso") 
   //     iconClass.includes("identityprovider")
    ) {
        return <Globe className="w-5 h-5" />;
    }

    if (
        displayName.includes("password") ||
        displayName.includes("username") 
    ) {
        return <KeyRound className="w-5 h-5" />;
    }

    return <FaKey className="w-5 h-5" />;
};

  
    return (
        <Template displayInfo={false} headerNode={msg("loginChooseAuthenticator")}>
           <div className="kc-select-mfa-container">
      <h1>{msg("loginChooseMfa")}</h1>

      <form
        id="kc-select-mfa-form"
        action={url.loginAction}
        method="post"
      >

     

                <input
            type="hidden"
            id="mfa-method-hidden-input"
            name="mfaMethod"
          />

        <div className="kc-select-auth-list space-y-2">
          {mfa?.map((requiredAction) => (
            <Button
              key={requiredAction.providerId}
              id={`mfa-${requiredAction.providerId}`}
              variant="outline"
              className="kc-select-auth-item w-full h-auto p-4 flex items-center justify-between text-left hover:bg-accent"
              onClick={() => submitMfa(requiredAction.providerId)}
              style={{ cursor: "pointer" }}
            >

              <div className="flex items-center gap-3 flex-1">
                                {getAuthenticatorIcon(requiredAction.providerId.toString())}

                                <div className="flex-1 min-w-0">
                                    <div className="font-medium text-sm">
                                        {requiredAction.name}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-1 whitespace-normal">
                                        {msg(`${requiredAction.providerId}-help-text`)}
                                    </div>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />

              {/* <div className="kc-select-auth-icon">
                <i className="kcAuthenticatorDefaultClass" />
              </div>

              <div className="kc-select-auth-body">
                <div className="kc-select-auth-heading">
                  ${requiredAction.name}
                </div>

                <div className="kc-select-auth-description">
                  {msg(`${requiredAction.providerId}-help-text`)}
                </div>
              </div> */}
            </Button>
          ))}

          <input
            type="hidden"
            id="mfa-method-hidden-input"
            name="mfaMethod"
          />
        </div>
      </form>

      {isSetupOptional && (
        <div style={{ marginTop: 20 }}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              submitMfa("");
            }}
          >
            {msg("skipSetup")}
          </a>
        </div>
      )}
    </div>
        </Template>
    );
}
