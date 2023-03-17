
namespace task_1Forms
{
    partial class Form1
    {
        /// <summary>
        ///  Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        ///  Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        ///  Required method for Designer support - do not modify
        ///  the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            this.lblNo1 = new System.Windows.Forms.Label();
            this.txtNo1 = new System.Windows.Forms.TextBox();
            this.lblNo2 = new System.Windows.Forms.Label();
            this.txtNo2 = new System.Windows.Forms.TextBox();
            this.lblSingle = new System.Windows.Forms.Label();
            this.cmbSingle = new System.Windows.Forms.ComboBox();
            this.lblDoubal = new System.Windows.Forms.Label();
            this.cmbDoubal = new System.Windows.Forms.ComboBox();
            this.btnSubmit = new System.Windows.Forms.Button();
            this.lblOutput = new System.Windows.Forms.Label();
            this.SuspendLayout();
            // 
            // lblNo1
            // 
            this.lblNo1.AutoSize = true;
            this.lblNo1.Location = new System.Drawing.Point(129, 102);
            this.lblNo1.Name = "lblNo1";
            this.lblNo1.Size = new System.Drawing.Size(46, 25);
            this.lblNo1.TabIndex = 0;
            this.lblNo1.Text = "No1";
            // 
            // txtNo1
            // 
            this.txtNo1.Location = new System.Drawing.Point(212, 99);
            this.txtNo1.Name = "txtNo1";
            this.txtNo1.Size = new System.Drawing.Size(219, 31);
            this.txtNo1.TabIndex = 1;
            // 
            // lblNo2
            // 
            this.lblNo2.AutoSize = true;
            this.lblNo2.Location = new System.Drawing.Point(129, 170);
            this.lblNo2.Name = "lblNo2";
            this.lblNo2.Size = new System.Drawing.Size(46, 25);
            this.lblNo2.TabIndex = 2;
            this.lblNo2.Text = "No2";
            // 
            // txtNo2
            // 
            this.txtNo2.Location = new System.Drawing.Point(212, 167);
            this.txtNo2.Name = "txtNo2";
            this.txtNo2.Size = new System.Drawing.Size(219, 31);
            this.txtNo2.TabIndex = 3;
            // 
            // lblSingle
            // 
            this.lblSingle.AutoSize = true;
            this.lblSingle.Location = new System.Drawing.Point(129, 234);
            this.lblSingle.Name = "lblSingle";
            this.lblSingle.Size = new System.Drawing.Size(60, 25);
            this.lblSingle.TabIndex = 4;
            this.lblSingle.Text = "Single";
            this.lblSingle.Click += new System.EventHandler(this.label1_Click);
            // 
            // cmbSingle
            // 
            this.cmbSingle.AutoCompleteCustomSource.AddRange(new string[] {
            "Prime",
            "Amstrong",
            "palindrom"});
            this.cmbSingle.FormattingEnabled = true;
            this.cmbSingle.Items.AddRange(new object[] {
            "Prime",
            "Amstrong",
            "Palindrom"});
            this.cmbSingle.Location = new System.Drawing.Point(212, 231);
            this.cmbSingle.Name = "cmbSingle";
            this.cmbSingle.Size = new System.Drawing.Size(219, 33);
            this.cmbSingle.TabIndex = 5;
            // 
            // lblDoubal
            // 
            this.lblDoubal.AutoSize = true;
            this.lblDoubal.Location = new System.Drawing.Point(129, 285);
            this.lblDoubal.Name = "lblDoubal";
            this.lblDoubal.Size = new System.Drawing.Size(70, 25);
            this.lblDoubal.TabIndex = 6;
            this.lblDoubal.Text = "Doubal";
            // 
            // cmbDoubal
            // 
            this.cmbDoubal.FormattingEnabled = true;
            this.cmbDoubal.Items.AddRange(new object[] {
            "Max",
            "Min",
            "Muli"});
            this.cmbDoubal.Location = new System.Drawing.Point(212, 282);
            this.cmbDoubal.Name = "cmbDoubal";
            this.cmbDoubal.Size = new System.Drawing.Size(219, 33);
            this.cmbDoubal.TabIndex = 7;
            // 
            // btnSubmit
            // 
            this.btnSubmit.Location = new System.Drawing.Point(129, 348);
            this.btnSubmit.Name = "btnSubmit";
            this.btnSubmit.Size = new System.Drawing.Size(112, 34);
            this.btnSubmit.TabIndex = 8;
            this.btnSubmit.Text = "Submit";
            this.btnSubmit.UseVisualStyleBackColor = true;
            this.btnSubmit.Click += new System.EventHandler(this.btnSubmit_Click);
            // 
            // lblOutput
            // 
            this.lblOutput.AutoSize = true;
            this.lblOutput.Location = new System.Drawing.Point(273, 357);
            this.lblOutput.Name = "lblOutput";
            this.lblOutput.Size = new System.Drawing.Size(0, 25);
            this.lblOutput.TabIndex = 9;
            // 
            // Form1
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(10F, 25F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(800, 450);
            this.Controls.Add(this.lblOutput);
            this.Controls.Add(this.btnSubmit);
            this.Controls.Add(this.cmbDoubal);
            this.Controls.Add(this.lblDoubal);
            this.Controls.Add(this.cmbSingle);
            this.Controls.Add(this.lblSingle);
            this.Controls.Add(this.txtNo2);
            this.Controls.Add(this.lblNo2);
            this.Controls.Add(this.txtNo1);
            this.Controls.Add(this.lblNo1);
            this.Name = "Form1";
            this.Text = "Form1";
            this.Load += new System.EventHandler(this.Form1_Load);
            this.ResumeLayout(false);
            this.PerformLayout();

        }

        #endregion

        private System.Windows.Forms.Label lblNo1;
        private System.Windows.Forms.TextBox txtNo1;
        private System.Windows.Forms.Label lblNo2;
        private System.Windows.Forms.TextBox txtNo2;
        private System.Windows.Forms.Label lblSingle;
        private System.Windows.Forms.ComboBox cmbSingle;
        private System.Windows.Forms.Label lblDoubal;
        private System.Windows.Forms.ComboBox cmbDoubal;
        private System.Windows.Forms.Button btnSubmit;
        private System.Windows.Forms.Label lblOutput;
    }
}

