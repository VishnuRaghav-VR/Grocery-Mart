import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiHeart,
  FiHome,
  FiLogOut,
  FiMail,
  FiMapPin,
  FiPackage,
  FiPhone,
  FiPlus,
  FiUser,
} from "react-icons/fi";
import {
  AddressModal,
  ConfirmationModal,
  EmptyState,
  ToastSnackbar,
} from "../../components/Customer_UI/Customer_UI";
import { customerAddresses, customerOrders } from "../../data/Customer_Data";
import "./Account.css";

const sections = [
  { id: "profile", label: "Profile", icon: FiUser },
  { id: "addresses", label: "Addresses", icon: FiMapPin },
  { id: "orders", label: "Orders", icon: FiPackage },
  { id: "wishlist", label: "Wishlist", icon: FiHeart },
];

// addresses prop comes from Customer_Data.js via the customerAddresses default.
const Account = ({ addresses = customerAddresses }) => {
  const [activeSection, setActiveSection] = useState("profile");
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const [isSavedToastOpen, setIsSavedToastOpen] = useState(false);

  return (
    <section className="account-page">
      <header className="account-page__header">
        <p>Manage your Subh-Mart account</p>
        <h1>My Account</h1>
      </header>

      <div className="account-page__layout">
        {/* Account navigation and sign-out action */}
        <aside className="account-sidebar">
          <div className="account-sidebar__identity">
            <span>AS</span>
            <div>
              <strong>Aarav Sharma</strong>
              <p>aarav.sharma@email.com</p>
            </div>
          </div>
          <nav aria-label="Account sections">
            {sections.map((section) => {
              const SectionIcon = section.icon;
              return (
                <button
                  type="button"
                  className={activeSection === section.id ? "is-active" : ""}
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                >
                  <SectionIcon aria-hidden="true" />
                  {section.label}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            className="account-sidebar__logout"
            onClick={() => setIsLogoutDialogOpen(true)}
          >
            <FiLogOut aria-hidden="true" />
            Logout
          </button>
        </aside>

        {/* The selected profile, address, order, or wishlist panel */}
        <div className="account-content">
          {activeSection === "profile" && (
            <section className="account-panel">
              <header className="account-panel__header">
                <div>
                  <h2>Personal information</h2>
                  <p>Keep your contact details up to date</p>
                </div>
                <button type="button" className="account-panel__edit">
                  Edit profile
                </button>
              </header>
              <div className="account-profile-form">
                <label>
                  Full name
                  <input type="text" defaultValue="Aarav Sharma" />
                </label>
                <label>
                  Email address
                  <span className="account-profile-form__field">
                    <FiMail aria-hidden="true" />
                    <input type="email" defaultValue="aarav.sharma@email.com" />
                  </span>
                  <span className="account-verified">
                    <FiCheckCircle aria-hidden="true" />
                    Verified
                  </span>
                </label>
                <label>
                  Phone number
                  <span className="account-profile-form__field">
                    <FiPhone aria-hidden="true" />
                    <input type="tel" defaultValue="+91 98765 43210" />
                  </span>
                  <span className="account-pending">Verification pending</span>
                </label>
                <label>
                  Date of birth
                  <input type="text" defaultValue="12 April 1995" />
                </label>
              </div>
              <button
                type="button"
                className="account-panel__save"
                onClick={() => setIsSavedToastOpen(true)}
              >
                Save changes
              </button>
            </section>
          )}

          {activeSection === "addresses" && (
            <section className="account-panel">
              <header className="account-panel__header">
                <div>
                  <h2>Saved addresses</h2>
                  <p>Your delivery destinations</p>
                </div>
                <button
                  type="button"
                  className="account-panel__add"
                  onClick={() => {
                    setSelectedAddress(null);
                    setIsAddressModalOpen(true);
                  }}
                >
                  <FiPlus aria-hidden="true" />
                  Add address
                </button>
              </header>
              {addresses.length > 0 ? (
                <div className="account-address-grid">
                {addresses.map((address, index) => (
                  <article className="account-address-card" key={address.id}>
                    <div className="account-address-card__top">
                      <span>
                        {index === 0 ? (
                          <FiHome aria-hidden="true" />
                        ) : (
                          <FiMapPin aria-hidden="true" />
                        )}
                        {address.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAddress(address);
                          setIsAddressModalOpen(true);
                        }}
                      >
                        Edit
                      </button>
                    </div>
                    <strong>{address.name}</strong>
                    <p>{address.address}</p>
                    <span>{address.phone}</span>
                  </article>
                ))}
                </div>
              ) : (
                <EmptyState
                  type="address"
                  actionLabel="Add Address"
                  onAction={() => {
                    setSelectedAddress(null);
                    setIsAddressModalOpen(true);
                  }}
                />
              )}
            </section>
          )}

          {activeSection === "orders" && (
            <section className="account-panel account-shortcut">
              <span className="account-shortcut__icon">
                <FiPackage aria-hidden="true" />
              </span>
              <h2>Order history</h2>
              <p>
                You have {customerOrders.length} recent orders. View order
                status and delivery details.
              </p>
              <Link to="/orders">View my orders</Link>
            </section>
          )}

          {activeSection === "wishlist" && (
            <section className="account-panel account-shortcut">
              <span className="account-shortcut__icon">
                <FiHeart aria-hidden="true" />
              </span>
              <h2>Saved favourites</h2>
              <p>Your wishlist is ready whenever you want to revisit it.</p>
              <Link to="/wishlist">Open wishlist</Link>
            </section>
          )}
        </div>
      </div>

      {/* Account dialogs and save feedback */}
      <AddressModal
        isOpen={isAddressModalOpen}
        address={selectedAddress}
        onClose={() => setIsAddressModalOpen(false)}
      />
      <ConfirmationModal
        isOpen={isLogoutDialogOpen}
        title="Log out of your account?"
        message="This is a preview confirmation. You’ll stay signed in."
        confirmLabel="Log out"
        intent="logout"
        onClose={() => setIsLogoutDialogOpen(false)}
        onConfirm={() => setIsLogoutDialogOpen(false)}
      />
      {isSavedToastOpen && (
        <ToastSnackbar
          type="success"
          message="Profile save is a visual preview only."
          onDismiss={() => setIsSavedToastOpen(false)}
        />
      )}
    </section>
  );
};

export default Account;
